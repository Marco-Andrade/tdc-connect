const express = require('express');
const http = require('http');
const socketIo = require('socket.io');
const cors = require('cors');
const { v4: uuidv4 } = require('uuid');
const path = require('path');

const app = express();
const server = http.createServer(app);
const io = socketIo(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"]
  }
});

app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// Armazenamento em memória (para MVP)
const users = new Map();
const connections = new Map();
const messages = new Map();

// Servir arquivos estáticos
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// API Routes
app.post('/api/login', (req, res) => {
  const { name, company, role, technologies } = req.body;
  const userId = uuidv4();
  
  const user = {
    id: userId,
    name,
    company,
    role,
    technologies: technologies.split(',').map(t => t.trim()),
    location: null,
    status: 'available',
    createdAt: new Date()
  };
  
  users.set(userId, user);
  res.json({ userId, user });
});

app.get('/api/users/:userId', (req, res) => {
  const user = users.get(req.params.userId);
  if (!user) return res.status(404).json({ error: 'Usuário não encontrado' });
  res.json(user);
});

// Listar todos os usuários cadastrados
app.get('/api/users', (req, res) => {
  const allUsers = Array.from(users.values()).map(user => ({
    ...user,
    location: user.location ? 'Disponível' : 'Não definida'
  }));
  res.json(allUsers);
});

app.post('/api/users/:userId/location', (req, res) => {
  const { latitude, longitude } = req.body;
  const user = users.get(req.params.userId);
  
  if (!user) return res.status(404).json({ error: 'Usuário não encontrado' });
  
  user.location = { latitude, longitude, updatedAt: new Date() };
  users.set(req.params.userId, user);
  
  // Notificar outros usuários sobre atualização de localização
  io.emit('location-update', { userId: req.params.userId, location: user.location });
  
  res.json({ success: true });
});

app.get('/api/users/:userId/nearby', (req, res) => {
  const currentUser = users.get(req.params.userId);
  if (!currentUser) {
    return res.json([]);
  }
  
  const nearbyUsers = [];
  const RADIUS_KM = 0.05; // 50 metros
  
  users.forEach((user, id) => {
    if (id !== req.params.userId && user.status === 'available') {
      let distance = 0;
      let isNearby = true;
      
      // Se ambos têm localização, calcular distância real
      if (currentUser.location && user.location) {
        distance = calculateDistance(
          currentUser.location.latitude,
          currentUser.location.longitude,
          user.location.latitude,
          user.location.longitude
        );
        isNearby = distance <= RADIUS_KM;
      }
      // Para MVP: mostrar todos os usuários se não tiver localização
      else if (!currentUser.location || !user.location) {
        distance = 0.01; // Simular proximidade para teste
        isNearby = true;
      }
      
      if (isNearby) {
        const commonTechs = user.technologies.filter(tech => 
          currentUser.technologies.includes(tech)
        );
        
        nearbyUsers.push({
          ...user,
          distance: Math.round(distance * 1000), // em metros
          commonTechnologies: commonTechs,
          relevanceScore: commonTechs.length * 10 + (50 - Math.round(distance * 1000))
        });
      }
    }
  });
  
  // Ordenar por relevância
  nearbyUsers.sort((a, b) => b.relevanceScore - a.relevanceScore);
  
  res.json(nearbyUsers);
});

app.post('/api/connect', (req, res) => {
  const { fromUserId, toUserId } = req.body;
  const connectionId = `${fromUserId}-${toUserId}`;
  
  connections.set(connectionId, {
    fromUserId,
    toUserId,
    createdAt: new Date(),
    status: 'connected'
  });
  
  // Criar sala de chat
  if (!messages.has(connectionId)) {
    messages.set(connectionId, []);
  }
  
  res.json({ connectionId, success: true });
});

app.get('/api/connections/:userId', (req, res) => {
  const userConnections = [];
  
  connections.forEach((connection, id) => {
    if (connection.fromUserId === req.params.userId || connection.toUserId === req.params.userId) {
      const otherUserId = connection.fromUserId === req.params.userId ? 
        connection.toUserId : connection.fromUserId;
      const otherUser = users.get(otherUserId);
      
      if (otherUser) {
        userConnections.push({
          connectionId: id,
          user: otherUser,
          createdAt: connection.createdAt
        });
      }
    }
  });
  
  res.json(userConnections);
});

app.get('/api/messages/:connectionId', (req, res) => {
  const connectionMessages = messages.get(req.params.connectionId) || [];
  res.json(connectionMessages);
});

// Socket.IO para chat em tempo real
io.on('connection', (socket) => {
  console.log('Usuário conectado:', socket.id);
  
  socket.on('join-chat', (connectionId) => {
    socket.join(connectionId);
  });
  
  socket.on('send-message', (data) => {
    const { connectionId, message, fromUserId } = data;
    const messageObj = {
      id: uuidv4(),
      message,
      fromUserId,
      timestamp: new Date()
    };
    
    if (!messages.has(connectionId)) {
      messages.set(connectionId, []);
    }
    
    const connectionMessages = messages.get(connectionId);
    connectionMessages.push(messageObj);
    
    // Manter apenas últimas 50 mensagens
    if (connectionMessages.length > 50) {
      connectionMessages.shift();
    }
    
    messages.set(connectionId, connectionMessages);
    
    io.to(connectionId).emit('new-message', messageObj);
  });
  
  socket.on('disconnect', () => {
    console.log('Usuário desconectado:', socket.id);
  });
});

// Função para calcular distância entre duas coordenadas
function calculateDistance(lat1, lon1, lat2, lon2) {
  const R = 6371; // Raio da Terra em km
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
    Math.sin(dLon/2) * Math.sin(dLon/2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
  return R * c;
}

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});