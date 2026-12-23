FROM node:24-alpine
LABEL org.opencontainers.image.source="https://github.com/Kene24/MonoRepo_of_Ken"
WORKDIR /app
COPY package*.json ./
RUN npm ci --omit=dev
COPY . .
EXPOSE 3000
USER node
CMD ["node", "server.js"]