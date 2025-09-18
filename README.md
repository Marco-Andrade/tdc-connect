# TDC Connect - MVP

MVP simples para conectar desenvolvedores no TDC através de proximidade física.

## Funcionalidades Implementadas

### ✅ Funcionalidades Básicas
- **Login simples**: Nome, empresa, cargo e tecnologias
- **Detecção de proximidade**: GPS com raio de 50 metros
- **Lista de pessoas próximas**: Ordenada por relevância (tecnologias em comum)
- **Sistema de conexão**: Botão para conectar com outros usuários
- **Chat básico**: Mensagens em tempo real via WebSocket
- **Interface responsiva**: Mobile-first design

### 🔧 Tecnologias Utilizadas
- **Frontend**: HTML5, CSS3, JavaScript (Vanilla)
- **Backend**: Node.js, Express.js
- **Tempo Real**: Socket.IO
- **Armazenamento**: Memória (para MVP)

## Como Executar

### Pré-requisitos
- Node.js (versão 14 ou superior)
- npm

### Instalação
```bash
# Instalar dependências
npm install

# Executar em modo desenvolvimento
npm run dev

# Ou executar em produção
npm start
```

### Acesso
- Abra o navegador em `http://localhost:3000`
- Permita acesso à localização quando solicitado
- Faça login com suas informações
- Explore usuários próximos e inicie conversas

## Estrutura do Projeto

```
tdc-connect/
├── server.js              # Servidor Express + Socket.IO
├── package.json           # Dependências do projeto
├── README.md             # Este arquivo
└── public/               # Arquivos estáticos
    ├── index.html        # Interface principal
    ├── style.css         # Estilos responsivos
    └── app.js           # Lógica do frontend
```

## Funcionalidades do MVP

### 1. Login e Perfil
- Cadastro simples com dados básicos
- Armazenamento temporário em memória
- Validação básica de campos obrigatórios

### 2. Geolocalização
- Solicitação de permissão de localização
- Atualização automática a cada 30 segundos
- Cálculo de distância entre usuários

### 3. Descoberta de Usuários
- Busca por usuários em raio de 50 metros
- Algoritmo simples de relevância:
  - Tecnologias em comum (peso maior)
  - Proximidade física
- Atualização em tempo real

### 4. Sistema de Conexão
- Conexão direta entre usuários
- Criação automática de sala de chat
- Histórico de conexões

### 5. Chat em Tempo Real
- Mensagens instantâneas via WebSocket
- Interface simples e intuitiva
- Histórico limitado (últimas 50 mensagens)

## Limitações do MVP

### 🚧 Funcionalidades Não Implementadas
- Autenticação OAuth (Google, GitHub, LinkedIn)
- Banco de dados persistente
- Sistema de match inteligente completo
- Filtros avançados
- Notificações push
- Modo invisível
- Exportação de contatos
- Criptografia de mensagens

### 📱 Considerações Técnicas
- Dados armazenados apenas em memória (perdidos ao reiniciar)
- Sem autenticação real (apenas identificação simples)
- GPS pode ser impreciso em ambientes fechados
- Sem otimizações de performance para muitos usuários

## Próximos Passos

Para evoluir este MVP para uma versão completa:

1. **Banco de Dados**: Implementar PostgreSQL + Redis
2. **Autenticação**: OAuth com provedores sociais
3. **Segurança**: Criptografia e validações
4. **Performance**: Otimizações e cache
5. **Features**: Filtros, notificações, modo invisível
6. **Deploy**: Configurar para produção na nuvem

## Testando o MVP

### Cenário de Teste
1. Abra duas abas/dispositivos diferentes
2. Faça login com usuários diferentes
3. Use a mesma localização (ou próxima)
4. Adicione tecnologias em comum
5. Verifique se os usuários aparecem na lista
6. Teste a funcionalidade de chat

### Dados de Teste Sugeridos

**Usuário 1:**
- Nome: João Silva
- Empresa: Tech Corp
- Cargo: Desenvolvedor Frontend
- Tecnologias: React, JavaScript, TypeScript

**Usuário 2:**
- Nome: Maria Santos
- Empresa: StartupXYZ
- Cargo: Desenvolvedora Fullstack
- Tecnologias: React, Node.js, JavaScript

## Contribuição

Este é um MVP simples. Para contribuir:
1. Fork o projeto
2. Crie uma branch para sua feature
3. Faça commit das mudanças
4. Abra um Pull Request

---

**Versão**: MVP 1.0  
**Data**: Dezembro 2024