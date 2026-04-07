# Deploy Guide — SocialForge AI

## 📦 Estrutura do Projeto

```
socialforge-ai/
├── frontend/          # HTML, CSS, JS (SPA estática)
│   ├── index.html
│   ├── css/
│   └── js/
├── backend/           # Node.js + Express API
│   ├── src/
│   │   └── server.js
│   ├── package.json
│   └── Dockerfile
├── .github/workflows/ # CI/CD
├── docker-compose.yml
└── README.md
```

## 🚀 Deploy Rápido

### Opção 1: Local (desenvolvimento)

```bash
# Backend
cd backend
npm install
npm run dev
# API rodando em http://localhost:3000

# Frontend (em outra aba)
cd frontend
python -m http.server 8080
# ou
npx serve .
# Dashboard em http://localhost:8080
```

### Opção 2: Docker Compose (tudo junto)

```bash
docker-compose up
# Backend: http://localhost:3000
# Frontend: http://localhost:8080 (se servir separado)
```

### Opção 3: GitHub Pages (frontend) + Azure App Service (backend)

#### Frontend → GitHub Pages

1. No repositório GitHub, vá em **Settings > Pages**
2. Source: **Deploy from a branch**
3. Branch: `main` → `/frontend` folder
4. Salvar → URL: `https://seuuser.github.io/socialforge-ai/`

#### Backend → Azure App Service

1. Criar App Service no Azure (Node.js 18 LTS)
2. Configurar Application Settings:
   - `NODE_ENV=production`
   - `PORT=3000`
3. Deploy via:
   - GitHub Actions (ver workflow)
   - Docker (push image no Azure Container Registry)
   - Zip deploy (código fonte)

**Importante**: No `server.js`, em produção, ele serve arquivos estáticos do frontend se `NODE_ENV=production`. Se quiser separado, use proxy no Azure.

## 🐙 GitHub Actions (CI/CD)

O workflow `.github/workflows/ci-cd.yml` faz:

1. **Test**: roda testes no push/PR
2. **Deploy Backend**: envia para Azure App Service
3. **Deploy Frontend**: envia para GitHub Pages

Configurar no GitHub:

- Azure Publish Profile (secrets `AZURE_WEBAPP_PUBLISH_PROFILE`)
- Pages enabled

## ☁️ Azure — Stack recomendada Capgemini

- **App Service** (Node.js)
- **Blob Storage** (para imagens/logs futuramente)
- **Application Insights** (monitoramento)
- **Azure DevOps ou GitHub Actions** (CI/CD)

## 🔐 Variáveis de Ambiente (backend/.env)

```bash
PORT=3000
NODE_ENV=production
# OPENAI_API_KEY=sk-... (opcional para IA real)
```

## ✅ Checklist antes de subir

- [ ] Testar local (`npm run dev` no backend)
- [ ] Verificar se frontend carrega API em `http://localhost:3000/api`
- [ ] Ajustar `API_BASE` no `frontend/js/api-client.js` se mudar domínio
- [ ] Commitar e push para GitHub
- [ ] Configurar GitHub Pages e Azure
- [ ] Testar URLs de produção

---

**Feito para impressionar recrutadores da Capgemini! 🚀**