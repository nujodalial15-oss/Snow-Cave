FROM nginxinc/nginx-unprivileged:stable-alpine
COPY index.html styles.css app.js content.js icons.js /usr/share/nginx/html/
COPY assets /usr/share/nginx/html/assets
EXPOSE 8080
