FROM node:18-alpine AS builder
WORKDIR /usr/src/app

# Build client
COPY ../client/package.json ../client/package-lock.json* ./client/
WORKDIR /usr/src/app/client
RUN npm install --legacy-peer-deps
COPY ../client ./
RUN npm run build

# Build server
FROM node:18-alpine AS server-builder
WORKDIR /usr/src/app
COPY package.json package-lock.json* ./
RUN npm install --production --legacy-peer-deps
COPY . ./

# Copy client build into server public folder
COPY --from=builder /usr/src/app/client/build ./client/build

ENV NODE_ENV=production
EXPOSE 5000
CMD ["node", "index.js"]
