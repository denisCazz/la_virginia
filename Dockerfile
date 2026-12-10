# Build
FROM node:22-alpine AS build
WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci

COPY . .
# Statistiche facoltative, incorporate nelle pagine in fase di build
ARG PUBLIC_GA_ID
ARG PUBLIC_PLAUSIBLE_DOMAIN
# Dominio pubblico (canonical, Open Graph, sitemap); default https://www.lavirginia.it
ARG SITE_URL
ENV PUBLIC_GA_ID=$PUBLIC_GA_ID PUBLIC_PLAUSIBLE_DOMAIN=$PUBLIC_PLAUSIBLE_DOMAIN SITE_URL=$SITE_URL
RUN npm run build

# Run Node standalone server (static pages + /api/prenota)
FROM node:22-alpine
WORKDIR /app

COPY --from=build /app/dist ./dist
COPY --from=build /app/package.json ./
COPY --from=build /app/node_modules ./node_modules

ENV HOST=0.0.0.0
ENV PORT=3000
EXPOSE 3000

CMD ["node", "./dist/server/entry.mjs"]
