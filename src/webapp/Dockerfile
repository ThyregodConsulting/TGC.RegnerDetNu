### STAGE 1:BUILD ###
FROM node:latest AS build

WORKDIR /dist/regnerdetnu

RUN npm cache clean --force
RUN npm install -g yarn
RUN npm install -g "@angular/cli@latest"

COPY . .
RUN yarn install
RUN ng build

### STAGE 2:RUN ###
FROM nginx:latest AS ngi

# Build metadata, supplied by CI. Defaults keep plain local builds working.
ARG APP_VERSION=local
ARG GIT_SHA=local
ARG BUILD_TIME=unknown

COPY --from=build /dist/regnerdetnu/dist/regnerdetnu/browser /usr/share/nginx/html

COPY /nginx.conf /etc/nginx/conf.d/default.conf

# Written at build time, served at /version by nginx
RUN printf '{"version":"%s","commit":"%s","buildTime":"%s"}\n' "${APP_VERSION}" "${GIT_SHA}" "${BUILD_TIME}" \
      > /usr/share/nginx/html/version.json

#CMD ["/bin/sh",  "-c",  "exec nginx -g 'daemon off;'"]
CMD ["/bin/sh", "-c", "envsubst < /usr/share/nginx/html/assets/config/dist.runtime.config.json > /usr/share/nginx/html/assets/config/runtime.config.json && exec nginx -g 'daemon off;'"]
