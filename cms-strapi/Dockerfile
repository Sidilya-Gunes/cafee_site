FROM node:20-alpine

# Install dependencies required for Strapi image processing and native builds
RUN apk update && apk add --no-cache build-base gcc autoconf automake zlib-dev libpng-dev nasm bash vips-dev git

WORKDIR /app

COPY package.json package-lock.json* ./
RUN npm install

COPY . .

EXPOSE 1337
CMD ["npm", "run", "develop"]
