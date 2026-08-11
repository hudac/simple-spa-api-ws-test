FROM nginx:alpine

# The nginx entrypoint runs envsubst on /etc/nginx/templates/*.template
# and writes the result to /etc/nginx/conf.d/ at container start.
COPY nginx.conf.template /etc/nginx/templates/default.conf.template
COPY index.html app.js /usr/share/nginx/html/

EXPOSE 80
