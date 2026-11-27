# syntax=docker/dockerfile:1

# ---------- Build stage ----------
FROM node:22-alpine AS build
WORKDIR /app

# Install dependencies first to leverage layer caching
COPY package.json package-lock.json ./
RUN npm ci

COPY . .

# VITE_* variables are embedded at BUILD time. Pass them with --build-arg.
ARG VITE_APP_TITLE
ARG VITE_APP_ENV=production
ARG VITE_API_BASE_URL
ARG VITE_BASE_PATH
ENV VITE_APP_TITLE=$VITE_APP_TITLE \
    VITE_APP_ENV=$VITE_APP_ENV \
    VITE_API_BASE_URL=$VITE_API_BASE_URL \
    VITE_BASE_PATH=$VITE_BASE_PATH

RUN npm run build

# ---------- Runtime stage ----------
# Unprivileged nginx: runs as a non-root user and can listen on any port >1024.
FROM nginxinc/nginx-unprivileged:stable-alpine AS runtime

# Port is configurable at RUNTIME (Render, Railway, Fly.io, Cloud Run set PORT).
ENV PORT=8080

# The official image renders /etc/nginx/templates/*.template with envsubst
# on start-up, substituting only variables that are defined (e.g. ${PORT}).
COPY nginx/default.conf.template /etc/nginx/templates/default.conf.template
COPY --from=build /app/dist /usr/share/nginx/html

EXPOSE 8080

HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD wget -q -O /dev/null "http://127.0.0.1:${PORT}/healthz" || exit 1
