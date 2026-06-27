# --- Etapa 1: construir el frontend React con Node ---
FROM node:20-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
# Build de producción (modo normal): el frontend consume /api/bff a través de nginx.
RUN npm run build

# --- Etapa 2: servir los archivos estáticos con nginx ---
FROM nginx:alpine
# Configuración que sirve la SPA y redirige /api al API Gateway.
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
