class TDCConnect {
    constructor() {
        this.currentUser = null;
        this.users = new Map(); // Simular banco local
        this.nearbyUsers = [];
        this.init();
    }
    
    init() {
        this.setupEventListeners();
        this.loadMockData();
    }
    
    loadMockData() {
        // Dados de exemplo para demonstração
        const mockUsers = [
            {
                id: '1',
                name: 'Ana Costa',
                company: 'TechStart',
                role: 'Desenvolvedora Backend',
                technologies: ['Node.js', 'Python', 'MongoDB'],
                distance: 25
            },
            {
                id: '2', 
                name: 'Carlos Silva',
                company: 'DevCorp',
                role: 'Frontend Developer',
                technologies: ['React', 'JavaScript', 'TypeScript'],
                distance: 35
            }
        ];
        
        mockUsers.forEach(user => this.users.set(user.id, user));
    }
    
    setupEventListeners() {
        document.getElementById('login-form').addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleLogin();
        });
        
        document.getElementById('refresh-btn').addEventListener('click', () => {
            this.refreshNearbyUsers();
        });
    }
    
    handleLogin() {
        const name = document.getElementById('name').value.trim();
        const company = document.getElementById('company').value.trim();
        const role = document.getElementById('role').value.trim();
        const technologies = document.getElementById('technologies').value.trim();
        
        if (!name || !company || !role || !technologies) {
            alert('Por favor, preencha todos os campos');
            return;
        }
        
        // Simular login local
        this.currentUser = {
            id: Date.now().toString(),
            name,
            company,
            role,
            technologies: technologies.split(',').map(t => t.trim())
        };
        
        document.getElementById('user-name').textContent = name;
        this.showScreen('main-screen');
        this.refreshNearbyUsers();
    }
    
    refreshNearbyUsers() {
        if (!this.currentUser) return;
        
        this.nearbyUsers = [];
        
        this.users.forEach((user, id) => {
            if (id !== this.currentUser.id) {
                const commonTechs = user.technologies.filter(tech => 
                    this.currentUser.technologies.some(myTech => 
                        myTech.toLowerCase().includes(tech.toLowerCase()) ||
                        tech.toLowerCase().includes(myTech.toLowerCase())
                    )
                );
                
                this.nearbyUsers.push({
                    ...user,
                    commonTechnologies: commonTechs,
                    relevanceScore: commonTechs.length * 10 + (50 - user.distance)
                });
            }
        });
        
        this.nearbyUsers.sort((a, b) => b.relevanceScore - a.relevanceScore);
        this.displayNearbyUsers();
    }
    
    displayNearbyUsers() {
        const container = document.getElementById('nearby-users');
        
        if (this.nearbyUsers.length === 0) {
            container.innerHTML = `
                <div class="empty-state">
                    <h3>Nenhum desenvolvedor encontrado</h3>
                    <p>Cadastre-se e outros participantes aparecerão aqui!</p>
                    <button onclick="app.refreshNearbyUsers()" style="margin-top: 15px; padding: 10px 20px; background: #4CAF50; color: white; border: none; border-radius: 6px; cursor: pointer;">Atualizar</button>
                </div>
            `;
            return;
        }
        
        container.innerHTML = this.nearbyUsers.map(user => `
            <div class="user-card">
                <div class="user-info-row">
                    <h3>${user.name}</h3>
                    <span class="distance">${user.distance}m</span>
                </div>
                <div class="company">${user.company}</div>
                <div class="role">${user.role}</div>
                <div class="technologies">
                    ${user.technologies.map(tech => `
                        <span class="tech-tag ${user.commonTechnologies.some(ct => ct.toLowerCase() === tech.toLowerCase()) ? 'common' : ''}">${tech}</span>
                    `).join('')}
                </div>
                ${user.commonTechnologies.length > 0 ? `
                    <div style="font-size: 12px; color: #4CAF50; margin-bottom: 10px;">
                        ${user.commonTechnologies.length} tecnologia(s) em comum
                    </div>
                ` : ''}
                <button class="connect-btn" onclick="app.connectToUser('${user.id}', '${user.name}')">
                    Conectar
                </button>
            </div>
        `).join('');
    }
    
    connectToUser(userId, userName) {
        alert(`Conectado com ${userName}! 🎉\n\nEm um app real, isso abriria um chat para vocês conversarem.`);
    }
    
    showScreen(screenId) {
        document.querySelectorAll('.screen').forEach(screen => {
            screen.classList.remove('active');
        });
        document.getElementById(screenId).classList.add('active');
    }
}

const app = new TDCConnect();