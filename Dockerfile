FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci --omit=dev

COPY src/ ./src/
COPY data/ ./data/

# The container speaks MCP over stdio: run it with `docker run -i --rm simple-mcp-server`.
CMD ["node", "src/index.js"]
