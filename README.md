# 🚀 CHECKLISTPRO

Sistema completo de gestão de checklists corporativos com controle de usuários, permissões e templates reutilizáveis.

---

## 📌 Sobre o Projeto

O **ChecklistPro** é uma aplicação fullstack desenvolvida com:

- **Frontend:** Next.js
- **Backend:** NestJS
- **Banco de dados:** (Sqlite)
- **Autenticação:** JWT
- **Controle de Permissões:** Usuário comum e Administrador

O sistema permite que empresas criem, gerenciem e acompanhem checklists operacionais com rastreabilidade completa de quem iniciou, atualizou e conferiu cada processo.

---

## 🧠 Problema Resolvido

Empresas precisam garantir que processos internos sejam executados corretamente (ex: conferência de equipamentos, auditorias, vistoria de obras, controle patrimonial).

Muitos desses processos são feitos manualmente ou em planilhas sem controle de histórico e auditoria.

O ChecklistPro resolve isso oferecendo:

- Controle de usuários
- Histórico de alterações
- Status de andamento
- Templates reutilizáveis
- Separação de permissões

---

## 🏗️ Arquitetura

<pre class="overflow-visible! px-0!" data-start="1363" data-end="1487"><div class="contain-inline-size rounded-2xl corner-superellipse/1.1 relative bg-token-sidebar-surface-primary"><div class="sticky top-[calc(var(--sticky-padding-top)+9*var(--spacing))]"><div class="absolute end-0 bottom-0 flex h-9 items-center pe-2"><div class="bg-token-bg-elevated-secondary text-token-text-secondary flex items-center gap-4 rounded-sm px-2 font-sans text-xs"></div></div></div><div class="overflow-y-auto p-4" dir="ltr"><code class="whitespace-pre!"><span><span>Frontend (Next</span><span>.js</span><span>)
        │
        │ HTTP / </span><span>REST</span><span> API
        ▼
Backend (NestJS)
        │
        ▼
Banco de Dados
</span></span></code></div></div></pre>

### 🔐 Autenticação

- Login com JWT
- Middleware de proteção de rotas
- Controle de acesso baseado em roles (ADMIN / USER)

---

## 👥 Perfis de Usuário

### 👤 Usuário Comum

- Iniciar checklist a partir de um template criado por um administrador
- Editar checklist em andamento (caso seja o seu)
- Visualizar checklists
- Atualizar status (caso seja o seu)
- Usar templates para gerar novos checklists

### 👑 Administrador

- Criar e editar templates
- Gerenciar usuários
- Definir permissões
- Conferir um checklist
- Usar templates para gerar novos checklists

---

## 📋 Funcionalidades

### ✅ Gestão de Checklists

- Criar checklist a partir de template
- Visualizar:
  - Quem iniciou
  - Último usuário que atualizou
  - Quem conferiu
  - Data e hora
- Status:
  - Pendente
  - Finalizado
- Edição em tempo real
- Histórico de ações

---

### 📑 Templates Dinâmicos

- Criar templates personalizados
- Um passo por linha
- Reutilização ilimitada
- Separação por tipo (ex: escritório, obra, tablet)

---

### 👥 Gestão de Usuários

- Criar usuários
- Definir perfil (ADMIN / USER)
- Controle de acesso por role

---

### 🔎 Tela Inicial

- Listagem de checklists
- Filtro por equipamento/setor
- Visualização rápida de status
- Acesso direto para visualizar/editar

---

## 🖥️ Tecnologias Utilizadas

### Frontend

- Next.js
- TypeScript
- TailwindCSS (se estiver usando)
- Axios

### Backend

- NestJS
- TypeScript
- JWT
- Bcrypt
- Prisma

---

## 📂 Estrutura do Projeto

### Backend

<pre class="overflow-visible! px-0!" data-start="2877" data-end="2971"><div class="contain-inline-size rounded-2xl corner-superellipse/1.1 relative bg-token-sidebar-surface-primary"><div class="sticky top-[calc(var(--sticky-padding-top)+9*var(--spacing))]"><div class="absolute end-0 bottom-0 flex h-9 items-center pe-2"><div class="bg-token-bg-elevated-secondary text-token-text-secondary flex items-center gap-4 rounded-sm px-2 font-sans text-xs"></div></div></div><div class="overflow-y-auto p-4" dir="ltr"><code class="whitespace-pre!"><span><span>checklist-pro</span><span>/
├── backend
│   ├── node_modules/
│   ├── prisma/
│   │   ├── migrations/
│   │   │   └── 20260219190115_dev/
│   │   │       └── migration files...
│   │   ├── migration_lock.toml
│   │   ├── dev.db
│   │   └── schema.prisma
│   ├── scripts/
│   │   └── create-users.ts
│   ├── src/
│   │   ├── auth/
│   │   │   ├── auth.controller.ts
│   │   │   ├── auth.module.ts
│   │   │   └── auth.service.ts
│   │   ├── checklists/
│   │   │   ├── checklists.controller.ts
│   │   │   ├── checklists.module.ts
│   │   │   └── checklists.service.ts
│   │   ├── templates/
│   │   │   ├── templates.controller.ts
│   │   │   ├── templates.module.ts
│   │   │   └── templates.service.ts
│   │   ├── users/
│   │   │   ├── users.controller.ts
│   │   │   ├── users.module.ts
│   │   │   └── users.service.ts
│   │   ├── app.module.ts
│   │   ├── main.ts
│   │   ├── prisma.module.ts
│   │   └── prisma.service.ts
│   ├── .env
│   ├── .env.example
│   ├── package-lock.json
│   ├── package.json
│   └── tsconfig.json
</span></span></code></div></div></pre>

### Frontend

<pre class="overflow-visible! px-0!" data-start="2987" data-end="3075"><div class="contain-inline-size rounded-2xl corner-superellipse/1.1 relative bg-token-sidebar-surface-primary"><div class="sticky top-[calc(var(--sticky-padding-top)+9*var(--spacing))]"><div class="absolute end-0 bottom-0 flex h-9 items-center pe-2"><div class="bg-token-bg-elevated-secondary text-token-text-secondary flex items-center gap-4 rounded-sm px-2 font-sans text-xs"></div></div></div><div class="overflow-y-auto p-4" dir="ltr"><code class="whitespace-pre!"><span><span>checklist-pro/
├── frontend
├── .next/
├── components/
│   ├── Footer.js
│   └── Nav.js
├── node_modules/
├── pages/
│   ├── checklist/
│   │   └── [id].js
│   ├── edit-checklist/
│   │   └── [id].js
│   ├── edit-template/
│   │   └── [id].js
│   ├── _app.js
│   ├── create-checklist.js
│   ├── dashboard.js
│   ├── index.js
│   ├── templates.js
│   └── users.js
├── hooks/
│   └── useRequireAuth.js
├── styles/
│   └── globals.css
├── .env
├── .env.example
├── package-lock.json
├── package.json
├── postcss.config.js
├── tailwind.config.js
└── README.md
</span></span></code></div></div></pre>

---

## 🔒 Segurança

- Senhas criptografadas com bcrypt
- Rotas protegidas por JWT
- Controle de permissão via Guards no NestJS
- Separação de responsabilidades (admin x user)

---

## ⚙️ Como Rodar o Projeto

### Backend

<pre class="overflow-visible! px-0!" data-start="3301" data-end="3353"><div class="contain-inline-size rounded-2xl corner-superellipse/1.1 relative bg-token-sidebar-surface-primary"><div class="sticky top-[calc(var(--sticky-padding-top)+9*var(--spacing))]"><div class="absolute end-0 bottom-0 flex h-9 items-center pe-2"><div class="bg-token-bg-elevated-secondary text-token-text-secondary flex items-center gap-4 rounded-sm px-2 font-sans text-xs"></div></div></div><div class="overflow-y-auto p-4" dir="ltr"><code class="whitespace-pre! language-bash"><span><span>cd</span><span> backend
npm install
npm run start
</span></span></code></div></div></pre>

### Frontend

<pre class="overflow-visible! px-0!" data-start="3369" data-end="3416"><div class="contain-inline-size rounded-2xl corner-superellipse/1.1 relative bg-token-sidebar-surface-primary"><div class="sticky top-[calc(var(--sticky-padding-top)+9*var(--spacing))]"><div class="absolute end-0 bottom-0 flex h-9 items-center pe-2"><div class="bg-token-bg-elevated-secondary text-token-text-secondary flex items-center gap-4 rounded-sm px-2 font-sans text-xs"></div></div></div><div class="overflow-y-auto p-4" dir="ltr"><code class="whitespace-pre! language-bash"><span><span>cd</span><span> frontend
npm install
npm run build
npm run start
</span></span></code></div></div></pre>

---

## 🌎 Variáveis de Ambiente

### Backend (.env)

<pre class="overflow-visible! px-0!" data-start="3472" data-end="3511"><div class="contain-inline-size rounded-2xl corner-superellipse/1.1 relative bg-token-sidebar-surface-primary"><div class="sticky top-[calc(var(--sticky-padding-top)+9*var(--spacing))]"><div class="absolute end-0 bottom-0 flex h-9 items-center pe-2"><div class="bg-token-bg-elevated-secondary text-token-text-secondary flex items-center gap-4 rounded-sm px-2 font-sans text-xs"></div></div></div><div class="overflow-y-auto p-4" dir="ltr"><code class="whitespace-pre!"><span><span>
DATABASE_URL=
USER_PASSWORD=
ADMIN_PASSWORD=
PORT=
</span></span></code></div></div></pre>

### Frontend (.env.local)

<pre class="overflow-visible! px-0!" data-start="3540" data-end="3589"><div class="contain-inline-size rounded-2xl corner-superellipse/1.1 relative bg-token-sidebar-surface-primary"><div class="sticky top-[calc(var(--sticky-padding-top)+9*var(--spacing))]"><div class="absolute end-0 bottom-0 flex h-9 items-center pe-2"><div class="bg-token-bg-elevated-secondary text-token-text-secondary flex items-center gap-4 rounded-sm px-2 font-sans text-xs"></div></div></div><div class="overflow-y-auto p-4" dir="ltr"><code class="whitespace-pre!"><span><span>NEXT_PUBLIC_API_URL=
NEXT_PUBLIC_FRONT_PORT=</span><span>
</span></span></code></div></div></pre>

---

## 📈 Diferenciais Técnicos

- Sistema com separação clara de responsabilidades
- Controle completo de auditoria
- Templates dinâmicos
- Arquitetura escalável
- Código organizado por módulos
- Estrutura pronta para evolução (logs, relatórios, exportações PDF)

---

## 🚀 Possíveis Melhorias Futuras

- Dashboard com gráficos
- Exportação de checklist em PDF
- Filtros avançados
- Paginação
- Logs de auditoria detalhados
- Deploy com Docker
- CI/CD
