# Nexus Trader Dashboard

Dashboard profissional para gerenciamento de Day Trade.

## 🚀 Funcionalidades

- ✅ Registro de operações com Gain/Loss
- ✅ Cálculo automático de L/P (Lucro/Prejuízo)
- ✅ Gráfico de evolução do capital com filtros (7d/30d/90d)
- ✅ Métricas de performance (Fator Lucro, Média Gain/Loss)
- ✅ Sistema de planos (Free, Pro, Premium, Enterprise)
- ✅ Pagamentos via PIX e USDT (criptomoedas)
- ✅ Exportação/Importação de dados (JSON/TXT/PDF)
- ✅ Sincronização com Firebase (opcional)
- ✅ Avatar personalizado com upload de imagem
- ✅ Interface responsiva e moderna
- ✅ Suporte mobile

## 📦 Instalação


## 📁 Estrutura do Projeto


📂 Nexus-Trader-Dashboard/
│
├── 📄 index.html
├── 📄 login.html               
│   
│            
├── 📂 css/              
│   ├── 📄 base.css              # Estilos da pagina
│   ├── 📄 layout.css            # Estilos d
│   ├── 📄 components.css        # Estilos da
│   ├── 📄 sidebar.css           # Estilos do
│   ├── 📄 modal.css             # Estilos do modal de carregamentos
│   ├── 📄 login.css             # Estilos do login
│   └── 📄 style.css             # Estilos do dashboard
│
├── 📂 js/
│   ├── 📄 firebase-config.js    # Configuração d             
│   ├── 📄 auth.js               # Autenticação Firebase (opcional)
│   ├── 📄 chart.js              # Funções do gráfico
│   ├── 📄 dashboard.js          # Funções principais do dashboard
│   ├── 📄 effects.js
│   ├── 📄 sidebar.js
│   ├── 📄 modal.js              # Splash loader
│   ├── 📄 toast.js              # Sistema de notificações 
│   ├── 📄 login.js              # Lógica do Login
│   ├── 📄 index.js              # Backup
│   └── 📄 script.js             # Exportações e inicialização
│
├── 📂 sideb/                
│   ├── 📄 analytics.js
│   ├── 📄 goals.js              # Metas
│   ├── 📄 trades-summary.js     # Historicos de trades
│   ├── 📄 avatar.js             # Avatar e usuário
│   ├── 📄 profile.js            # Perfil
│   ├── 📄 settings.js           # Configurações
│   ├── 📄 stats.js              # Estasticas 
│   └── 📄 plans.js              # Planos pagos
│    
│ 
└── 📄 README.md                 # Instruções

---------------------------------------------------------------------------------


🔥 Firebase
│
├── 📁 Authentication
│   └── users/
│       ├── uid_123456/
│       │   ├── email: "joao@email.com"
│       │   ├── name: "João Silva"
│       │   ├── plan: "premium"
│       │   ├── createdAt: "2025-01-01"
│       │   └── lastLogin: "2025-03-28"
│       │
│       └── uid_789012/
│           └── ...
│
├── 📁 Realtime Database
│   └── users/
│       ├── uid_123456/
│       │   ├── data/
│       │   │   ├── initialCapital: 10000
│       │   │   ├── currentCapital: 12500
│       │   │   └── trades: [...]
│       │   │
│       │   ├── profile/
│       │   │   ├── name: "João Silva"
│       │   │   ├── avatar: "base64..."
│       │   │   └── settings: {...}
│       │   │
│       │   └── subscription/
│       │       ├── plan: "premium"
│       │       ├── expiresAt: "2025-04-28"
│       │       └── stripeId: "sub_xxx"
│       │
│       └── uid_789012/
│           └── ...
│
└── 📁 Cloud Storage
    └── avatars/
        ├── uid_123456.jpg
        └── uid_789012.png
