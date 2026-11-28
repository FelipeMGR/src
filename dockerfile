# syntax=docker/dockerfile:1

FROM node:22-bookworm-slim

ENV EXPO_NO_TELEMETRY=1

WORKDIR /app
RUN chown node:node /app
USER node

COPY --chown=node:node package.json package-lock.json ./
RUN npm ci --no-audit --no-fund

RUN npm ls expo-sqlite

COPY --chown=node:node . .

EXPOSE 8081

HEALTHCHECK --interval=30s --timeout=5s --start-period=60s --retries=3 \
  CMD node -e "fetch('http://127.0.0.1:8081/status').then(r=>r.text()).then(t=>process.exit(t.includes('running')?0:1)).catch(()=>process.exit(1))"

CMD ["npx", "expo", "start"]