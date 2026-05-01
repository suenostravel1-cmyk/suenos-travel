FROM node:20-slim

WORKDIR /app

# Copy package files first (for better Docker layer caching)
COPY package.json package-lock.json* ./

# Install dependencies
RUN npm install

# Copy source code
COPY . .

# Verify index.html is correct (forces cache invalidation if changed)
RUN cat index.html | grep "src/main.tsx"

# Build frontend + backend
RUN npm run build

# Create uploads directory
RUN mkdir -p uploads

# Set production environment
ENV NODE_ENV=production
ENV PORT=3000

EXPOSE 3000

# Start production server
CMD ["npm", "start"]
