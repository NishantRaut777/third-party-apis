# Base nodejs image
FROM node:18-alpine

# App directory inside container
WORKDIR /usr/src/app

# Copy dependency files
COPY package*.json ./

# Install dependencies
RUN npm install --only=production

# Copy application source
COPY . .

# Expose port
EXPOSE 3000

# Start server
CMD ["node", "server.js"]