# Use an official Node runtime as a parent image
FROM node:18-alpine

# Create app directory
WORKDIR /usr/src/app

# Install app dependencies
COPY package*.json ./
RUN npm install --production

# Bundle app source
COPY . .

# Expose port and set default env
EXPOSE 3000
ENV PORT=3000

# Start the app
CMD ["node", "index.js"]
