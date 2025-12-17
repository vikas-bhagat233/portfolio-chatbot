# Portfolio Chatbot (Client + Server)

Fast, reliable portfolio website with an AI chatbot grounded on your own data (About, Projects, Skills, Education, Contact). Built with Next.js (client) and Express (server) with Groq LLM.

## Features
- Modern portfolio UI with hero, projects grid, skills tabs, education, and contact.
- Floating chatbot with typing indicator, quick replies, dark/light theme.
- Bot answers in clean Markdown (bullets, links) via `react-markdown` + `remark-gfm`.
- Grounded responses: server injects a Portfolio Knowledge Base so answers come from your data.
- MongoDB conversation logging (optional).

## Tech Stack
- Client: Next.js 14, React 18, `react-markdown`, `remark-gfm`
- Server: Node.js, Express, Groq SDK, Mongoose
- DB: MongoDB (Atlas or local)

## Monorepo Structure
```
/ (root)
├─ package.json
├─ client/
│  ├─ package.json
│  ├─ public/
│  │  └─ logos/           # Place institution logos here (dbit.png, chm.png, fatima.png)
│  └─ src/
│     ├─ components/
│     │  ├─ chatbot/
│     │  └─ portfolio/
│     ├─ pages/
│     │  ├─ index.js
│     │  └─ api/chat.js   # Client proxy to backend
│     └─ styles/globals.css
├─ server/
│  ├─ server.js
│  ├─ controllers/
│  ├─ routes/
│  ├─ services/
│  ├─ models/
│  └─ utils/
└─ shared/
   ├─ constants.js
   └─ portfolioData.js    # Central portfolio KB for chatbot grounding
```

## Prerequisites
- Node.js 18+
- MongoDB URI (Atlas or local)
- Groq API key (https://console.groq.com/)

## Setup
1) Install client deps
```
cd client
npm install
```
2) Install server deps
```
cd ../server
npm install
```

## Environment
- Client: create `client/.env.local`
```
NEXT_PUBLIC_PHONE="+91-XXXXXXXXXX"
NEXT_PUBLIC_EMAIL="you@example.com"
```
- Server: create `server/.env`
```
PORT=5000
GROQ_API_KEY=sk-...
MONGO_URI=mongodb+srv://<user>:<pass>@<cluster>/<db>?retryWrites=true&w=majority
```

## Run (two terminals)
- Client (Next.js)
```
cd client
npm run dev
```
- Server (Express)
```
cd server
npm start
```
- App URLs
  - Client: http://localhost:3000 (or 3001 if 3000 is busy)
  - API:    http://localhost:5000/api/chat

## Chatbot Grounding
- Grounded KB source: [shared/portfolioData.js](shared/portfolioData.js)
- The server builds a "Portfolio Knowledge Base" string (About, Projects, Education, Skills, Contact) and injects it into the Groq chat completion messages.
- If a user asks for info not in the KB, the bot replies: "I don't have that information yet."

## Styling Notes
- Global styles and theme variables live in [client/src/styles/globals.css](client/src/styles/globals.css).
- Portfolio components use utility classes like `.section`, `.container`, `.projects-grid`, `.project-card`, `.tag`, `.badge`.
- Education logos: put PNGs in `client/public/logos/` and ensure the paths match in [Education.jsx](client/src/components/portfolio/Education.jsx).

## Troubleshooting
- Port in use (5000): stop the existing process or change `PORT` in `server/.env`.
- Next.js cache hiccups: stop dev server and remove `.next` folder in `client`.
- CSS syntax error: ensure `globals.css` has balanced braces; the responsive blocks should end before chat styles.
- 401 from Groq: verify `GROQ_API_KEY` in `server/.env` and restart server.
- Model errors: the server uses `llama-3.1-8b-instant`. Update if decommissioned.

## Deploy
- Client: build with `npm run build` in `/client` and deploy to Vercel/Netlify.
- Server: deploy to services like Render/Fly/Heroku; set env vars (`GROQ_API_KEY`, `MONGO_URI`, `PORT`).
- Update client API route if your server URL changes (proxy in `client/src/pages/api/chat.js`).

## Scripts
- Client
  - `npm run dev` — start Next.js dev server
- Server
  - `npm start` — start Express server

## License
This project is for personal portfolio use. No license provided.
