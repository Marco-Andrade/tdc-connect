# TDC Connect - Especificação do Projeto

## 1. Visão Geral

### Objetivo
Conectar desenvolvedores no The Developer's Conference (TDC) através de proximidade física, facilitando networking e troca de conhecimento.

### Contexto do Evento
- **Evento**: The Developer's Conference (TDC)
- **Duração**: 3 dias
- **Participantes**: ~2.000 pessoas/dia, ~6.000 total
- **Público-alvo**: Desenvolvedores, tech leads, arquitetos, estudantes
- **Formato**: Presencial, múltiplas trilhas/salas simultâneas

## 2. Problema

### Dores Identificadas
- Dificuldade para encontrar pessoas com interesses técnicos similares
- Falta de conexão entre participantes da mesma palestra/área
- Barreiras para formar grupos de discussão técnica
- Perda de contatos interessantes pós-evento
- Timidez para abordar desconhecidos em eventos

### Oportunidade
Criar uma plataforma web mobile que use proximidade física para facilitar conexões relevantes entre desenvolvedores.

## 3. Solução Proposta

### Conceito Principal
App web responsivo que detecta desenvolvedores próximos fisicamente e sugere conexões baseadas em perfil técnico e interesses.

### Funcionalidades Core

#### 3.1 Detecção de Proximidade
- Localização em tempo real via GPS
- Raio de detecção: 50 metros
- Atualização a cada 30 segundos
- Filtro por andar/sala quando disponível

#### 3.2 Perfil do Usuário
**Dados Obrigatórios:**
- Nome completo
- Empresa/Organização
- Cargo/Função
- 3-5 tecnologias principais

**Dados Opcionais:**
- Bio (máx. 150 caracteres)
- Objetivo no evento (networking, aprender, recrutar, etc.)
- LinkedIn, GitHub, Twitter
- Disponibilidade para mentoria

#### 3.3 Sistema de Match
**Algoritmo de Relevância:**
- Tecnologias em comum (peso 40%)
- Proximidade física (peso 30%)
- Complementaridade de senioridade (peso 20%)
- Objetivos compatíveis (peso 10%)

#### 3.4 Interface de Conexão
- Lista de pessoas próximas ordenada por relevância
- Cards com foto, nome, empresa, tech stack
- Botão "Conectar" para iniciar conversa
- Status de disponibilidade (disponível, ocupado, invisível)

#### 3.5 Chat Simples
- Mensagens diretas entre usuários conectados
- Histórico limitado (últimas 50 mensagens)
- Notificações push
- Compartilhamento de contatos (LinkedIn, WhatsApp)

## 4. Requisitos Técnicos

### 4.1 Performance
- Suporte a 500+ usuários simultâneos por área
- Tempo de resposta < 2s para busca de proximidade
- Funcionar com conexão 4G instável
- Cache local para funcionalidade offline básica

### 4.2 Tecnologia
**Frontend:**
- Progressive Web App (PWA)
- Framework: React ou Vue.js
- UI responsiva (mobile-first)
- Service Workers para cache

**Backend:**
- API REST
- WebSocket para atualizações em tempo real
- Banco de dados: PostgreSQL + Redis (cache)
- Geolocalização: PostGIS

**Infraestrutura:**
- Deploy em nuvem (AWS/GCP)
- CDN para assets estáticos
- Load balancer
- Monitoramento em tempo real

### 4.3 Segurança e Privacidade
- Login via OAuth (Google, GitHub, LinkedIn)
- Dados pessoais criptografados
- Opção de modo invisível
- Controle granular de visibilidade do perfil
- Compliance com LGPD

## 5. User Stories

### 5.1 Participante Iniciante
**Como** desenvolvedor júnior no meu primeiro TDC  
**Quero** encontrar desenvolvedores sênior próximos dispostos a mentoria  
**Para** fazer networking e aprender com experiências reais

### 5.2 Tech Lead
**Como** tech lead experiente  
**Quero** conectar com outros líderes técnicos na mesma palestra  
**Para** trocar experiências sobre gestão e arquitetura

### 5.3 Recrutador Técnico
**Como** recrutador técnico  
**Quero** identificar desenvolvedores com skills específicas próximos  
**Para** fazer networking direcionado e apresentar oportunidades

### 5.4 Palestrante
**Como** palestrante  
**Quero** me conectar com quem assistiu minha apresentação  
**Para** continuar discussões e responder dúvidas

### 5.5 Estudante
**Como** estudante de tecnologia  
**Quero** encontrar outros estudantes e profissionais iniciantes  
**Para** formar grupos de estudo e troca de experiências

## 6. Fluxo do Usuário

### 6.1 Onboarding (< 2 minutos)
1. Acesso via QR code ou link
2. Login social (Google/GitHub/LinkedIn)
3. Preenchimento do perfil básico
4. Permissão de localização
5. Tutorial rápido (30s)

### 6.2 Uso Principal
1. Visualizar pessoas próximas
2. Filtrar por tecnologia/interesse
3. Enviar solicitação de conexão
4. Chat para quebrar o gelo
5. Trocar contatos externos

### 6.3 Pós-Evento
1. Exportar contatos feitos
2. Continuar conversas iniciadas
3. Avaliar conexões (feedback)

## 7. Desafios Técnicos

### 7.1 Localização Indoor
- **Problema**: GPS impreciso em ambientes fechados
- **Solução**: Combinação GPS + beacons Bluetooth + mapeamento manual

### 7.2 Consumo de Bateria
- **Problema**: Geolocalização constante drena bateria
- **Solução**: Otimização de frequência + modo economia

### 7.3 Privacidade
- **Problema**: Usuários podem não querer compartilhar localização
- **Solução**: Controles granulares + modo invisível

### 7.4 Escalabilidade
- **Problema**: Muitas pessoas em espaço pequeno
- **Solução**: Particionamento geográfico + cache distribuído

## 8. Métricas de Sucesso

### 8.1 Adoção
- 30%+ dos participantes do evento usam o app
- 80%+ completam o onboarding
- Tempo médio de primeira conexão < 5 minutos

### 8.2 Engajamento
- 5+ conexões por usuário ativo
- 70%+ das conversas iniciadas resultam em troca de contatos
- Sessão média > 15 minutos

### 8.3 Qualidade
- NPS > 7.0
- 90%+ dos usuários consideram conexões relevantes
- < 5% de reports por comportamento inadequado

## 9. Roadmap de Desenvolvimento

### 9.1 MVP (4 semanas)
- [ ] Autenticação social
- [ ] Perfil básico
- [ ] Detecção de proximidade simples
- [ ] Lista de pessoas próximas
- [ ] Chat básico

### 9.2 V1.0 (6 semanas)
- [ ] Sistema de match inteligente
- [ ] Filtros avançados
- [ ] Notificações push
- [ ] Modo invisível
- [ ] Exportação de contatos

### 9.3 V1.1 (8 semanas)
- [ ] Integração com agenda do evento
- [ ] Grupos por interesse
- [ ] Gamificação básica
- [ ] Analytics detalhado

## 10. Considerações de Negócio

### 10.1 Modelo de Receita (Futuro)
- Freemium para participantes
- Premium para organizadores de eventos
- Patrocínio de empresas
- Analytics para recrutadores

### 10.2 Escalabilidade
- Replicável para outros eventos tech
- Adaptável para eventos corporativos
- Potencial para eventos virtuais/híbridos

### 10.3 Parcerias
- Integração com plataformas de eventos
- Parcerias com comunidades tech
- Colaboração com organizadores do TDC

---

**Versão**: 1.0  
**Data**: Dezembro 2024  
**Autor**: Especificação para TDC Connect