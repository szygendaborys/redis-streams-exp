FROM node:24-alpine
WORKDIR /app
COPY package.json .
RUN npm install --prefix /app_root
COPY . .
CMD ["node", "index.js"]
