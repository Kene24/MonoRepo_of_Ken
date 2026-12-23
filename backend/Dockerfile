FROM node:24-alpine
LABEL org.opencontainers.image.source="https://github.com/Kene24/MonoRepo_of_Ken"

# patch OS packages that already have fixes (busybox...)
RUN apk upgrade --no-cache

WORKDIR /app
COPY package*.json ./

# install runtime deps, then remove npm: the app only needs node at runtime
RUN npm ci --omit=dev \
 && rm -rf /usr/local/lib/node_modules/npm /usr/local/bin/npm /usr/local/bin/npx

COPY . .
EXPOSE 3000
USER node
CMD ["node", "server.js"]