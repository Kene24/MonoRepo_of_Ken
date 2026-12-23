FROM nginx:alpine
LABEL org.opencontainers.image.source="https://github.com/Kene24/MonoRepo_of_Ken"

# patch OS packages that already have fixes (busybox...)
RUN apk upgrade --no-cache

COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY index.html /usr/share/nginx/html/index.html
EXPOSE 80