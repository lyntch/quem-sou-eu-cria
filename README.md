# Quem Sou Eu? — Versão de cria

Party game multiplayer online em tempo real (na pegada de Stopots, Gartic e Stuck On Me) onde cada jogador recebe uma identidade secreta colada **"na testa"** — visível para toda a mesa, menos para o próprio dono — e precisa descobrir quem é fazendo perguntas de Sim/Não (pelo chat ou na call do Discord).

## Principais recursos

- **Salas em tempo real** com código curto (`CRIA-4829`) e link de convite (`/?sala=CRIA-4829`), sem banco de dados nem API keys.
- **Regra anti-trapaça no servidor:** o back-end serializa o estado individualmente por jogador e sempre envia `identity: null` para o próprio dono enquanto ele não acertar ou a rodada não terminar.
- **Dois modos de jogo:**
  - **Baralho Pronto ("De Cria"):** 10 categorias prontas com 24 cartas com foto e resumo cada (240 cartas no total: *Cultura BR & Memes*, *Futebol*, *Esportistas*, *Só Gente Boa*, *Streamers & Internet*, *Filmes*, *Séries*, *Animes*, *Famosos & Subcelebridades* e *Brasilidades*).
  - **Modo Livre (Raiz):** cada jogador escreve em segredo quem outro amigo sorteado vai levar na testa.
- **Feito pra jogar no celular, PC e call no Discord:** botão *"Fiz a pergunta na call"*, votação instantânea (**Sim / Não / Mais ou Menos**), validação de palpite (**Acertou! / Errou!**), cronômetro sincronizado pelo servidor (`30s`, `60s`, `90s` ou `Sem limite`), **Minhas Anotações** privadas por rodada, chat e reações rápidas.
- **Tema Claro & Escuro** editorial com alternância no cabeçalho e persistência automática.

---

## Como rodar localmente

### Pré-requisitos
- **Node.js 20+** (instalado em `%LOCALAPPDATA%\Programs\nodejs` ou globalmente no `PATH`).

### 1. Instalar dependências (raiz, servidor e cliente)
```bash
npm run install:all
```

### 2. Subir back-end + front-end juntos
```bash
npm run dev
```
- **Front-end (Vite):** `http://localhost:5173`
- **Back-end (Express + Socket.IO):** `http://localhost:3001`

> **Dica no Windows PowerShell:** se o PowerShell bloquear `npm.ps1` por política de execução, rode `npm.cmd run install:all` e `npm.cmd run dev` (ou use Prompt de Comando / Git Bash).

### 3. Build de produção (verificação TypeScript + bundle)
```bash
npm run build
```

---

## Onde editar ou adicionar baralhos de personagens

Todos os baralhos prontos ficam centralizados em um único arquivo:

- [`server/src/data/decks.ts`](server/src/data/decks.ts)

Para adicionar personagens, basta inserir novos objetos `{ name: 'Nome', imageUrl: 'https://...', bio: 'Resumo curto sobre quem é a pessoa.' }` no array `cards` de qualquer categoria (ou adicionar uma categoria nova em `DECKS` com `id` único). Se deixar `imageUrl: ''`, a interface exibe automaticamente um selo com as iniciais. Em modo `npm run dev`, o servidor recarrega automaticamente ao salvar.

---

## Como publicar de graça (GitHub Pages + Render)

O projeto já vem pronto com `render.yaml` (back-end) e `.github/workflows/deploy-pages.yml` (front-end automático no GitHub Pages).

### 1. Subir o projeto para o GitHub
1. Crie um repositório **público** no GitHub (ex: `quem-sou-eu-cria`), sem adicionar README/.gitignore lá.
2. Envie a pasta do projeto pelo **GitHub Desktop** (*File → Add local repository → Publish repository*) ou via Git no terminal (o `.gitignore` já ignora `node_modules` e `dist` automaticamente).

### 2. Publicar o Back-end de graça no Render
1. Entre no [Render](https://render.com) com sua conta do GitHub.
2. Clique em **New → Blueprint** (ou **New → Web Service**), selecione o repositório `quem-sou-eu-cria` e clique em **Apply** (o arquivo `render.yaml` já configura tudo no plano **Free**: `rootDir: server`, build, start e `/api/health`).
3. Aguarde o deploy ficar **Live** e copie a URL gerada (ex: `https://quem-sou-eu-cria-server.onrender.com`).

### 3. Publicar o Front-end de graça no GitHub Pages
1. No seu repositório no GitHub, vá em **Settings → Secrets and variables → Actions → aba Variables** e clique em **New repository variable**:
   - **Name:** `VITE_SERVER_URL`
   - **Value:** a URL do seu servidor no Render (sem `/` no final, ex: `https://quem-sou-eu-cria-server.onrender.com`)
2. Em **Settings → Pages**, em *Build and deployment → Source*, escolha **GitHub Actions**.
3. Vá na aba **Actions**, clique em **Deploy Front-end no GitHub Pages → Run workflow** e aguarde ~1 minuto.
4. Pronto! O link final aparece lá mesmo (ex: `https://SEU-USUARIO.github.io/quem-sou-eu-cria/`).

> **Dica (opcional):** se preferir restringir o CORS depois que estiver no ar, no Render altere a variável `CLIENT_ORIGIN` de `*` para `https://SEU-USUARIO.github.io` (só o domínio, sem o nome do repositório).
>
> **Nota sobre o plano gratuito do Render:** a instância entra em suspensão após ~15 min sem uso e leva cerca de 20–30s para acordar na primeira conexão (o site já mostra um aviso automático enquanto acorda). Depois de acordar, a partida roda em tempo real normalmente.

### Alternativa opcional para o front-end: Vercel ou Netlify
Se preferir hospedar o front-end na **Vercel** ou **Netlify** (também grátis): importe o repositório com **Root Directory** = `client`, **Build Command** = `npm run build`, **Output Directory** = `dist` e adicione a variável `VITE_SERVER_URL` com a URL do Render.
