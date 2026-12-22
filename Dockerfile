FROM node:22-bookworm-slim
WORKDIR /app
RUN apt-get update && apt-get install -y --no-install-recommends ffmpeg imagemagick && rm -rf /var/lib/apt/lists/*
COPY . .
RUN sh generate-audio.sh && sh generate-icons.sh
ENV PORT=8080
EXPOSE 8080
CMD ["node", "server.mjs"]
