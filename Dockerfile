# صفحة ثابتة يقدّمها nginx على المنفذ 8080
FROM nginxinc/nginx-unprivileged:stable-alpine
COPY index.html styles.css app.js content.js icons.js /usr/share/nginx/html/
COPY assets /usr/share/nginx/html/assets
EXPOSE 8080
