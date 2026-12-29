FROM node:24-alpine AS check
WORKDIR /site
COPY index.html style.css script.js ./
COPY assets/ ./assets/
COPY ci/check-site.cjs /check-site.cjs
RUN node --check script.js && node /check-site.cjs

FROM nginx:stable-alpine
COPY --from=check /site/ /usr/share/nginx/html/
EXPOSE 80
