# Frontend - Lista de Alimentos

App React (Vite) para teste de deploy na Vercel. Consome a API do backend e exibe a lista de alimentos.

## Como rodar localmente

```bash
npm install
cp .env.example .env
npm run dev
```

A app sobe em `http://localhost:5173`.

## Variáveis de ambiente

- `VITE_API_URL` - URL do backend (ex: `https://meu-backend.up.railway.app`)

## Deploy na Vercel

1. Importe o repositório no [Vercel](https://vercel.com/)
2. Vercel detecta Vite automaticamente
3. Em **Environment Variables**, defina `VITE_API_URL` com a URL pública do backend no Railway
4. Deploy
