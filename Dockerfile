# syntax=docker/dockerfile:1

# ---------- base ----------
# Vite 8 pede Node 20.19+ ou 22.12+. Imagem "slim" (glibc) evita problema com
# os binários nativos do Rolldown/Tailwind que o Alpine (musl) às vezes tem.
FROM node:22-slim AS base
WORKDIR /app

# ---------- dependências ----------
FROM base AS deps
COPY package.json .npmrc ./
RUN npm install --no-audit --no-fund

# ---------- desenvolvimento (docker compose up) ----------
FROM deps AS dev
ENV NODE_ENV=development
EXPOSE 8080
# O código entra por volume (ver docker-compose.yml); aqui só sobe o Vite.
CMD ["npm", "run", "dev", "--", "--host", "0.0.0.0", "--port", "8080"]

# ---------- build de produção ----------
FROM deps AS build
COPY . .
# Por padrão o config do Lovable gera build para Cloudflare.
# Para rodar em container Node, o Nitro precisa do preset node-server.
ENV NITRO_PRESET=node-server
RUN npm run build

# ---------- produção ----------
FROM node:22-slim AS prod
WORKDIR /app
ENV NODE_ENV=production HOST=0.0.0.0 PORT=3000
# O servidor gerado pelo Nitro já traz o que precisa: não precisa de node_modules.
COPY --from=build /app/.output ./.output
EXPOSE 3000
USER node
CMD ["node", ".output/server/index.mjs"]
