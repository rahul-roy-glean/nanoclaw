# NanoClaw Capsule Base Image
# Build context: NanoClaw repo root
# Usage: docker build -f capsule/Dockerfile -t nanoclaw-capsule .

FROM node:22-slim

# System dependencies: Chromium, git, curl, Python for health endpoint
RUN apt-get update && apt-get install -y \
    build-essential \
    python3-dev \
    chromium \
    fonts-liberation \
    fonts-noto-cjk \
    fonts-noto-color-emoji \
    libgbm1 \
    libnss3 \
    libatk-bridge2.0-0 \
    libgtk-3-0 \
    libx11-xcb1 \
    libxcomposite1 \
    libxdamage1 \
    libxrandr2 \
    libasound2 \
    libpangocairo-1.0-0 \
    libcups2 \
    libdrm2 \
    libxshmfence1 \
    curl \
    git \
    python3 \
    python3-pip \
    && rm -rf /var/lib/apt/lists/*

# Chromium path for agent-browser / Playwright
ENV AGENT_BROWSER_EXECUTABLE_PATH=/usr/bin/chromium
ENV PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH=/usr/bin/chromium

ARG GCLOUD_SDK_VERSION=555.0.0-0
ENV GCLOUD_SDK_VERSION=${GCLOUD_SDK_VERSION}
COPY capsule/google-cloud-sdk.list /etc/apt/sources.list.d/google-cloud-sdk.list
# Add Google Cloud SDK apt key and install
RUN curl -fsSL https://packages.cloud.google.com/apt/doc/apt-key.gpg \
      | gpg --dearmor --no-tty -o /usr/share/keyrings/cloud.google.gpg && \
    apt-get update -y && \
    apt-get -y install google-cloud-cli=${GCLOUD_SDK_VERSION} && \
    rm -rf /var/lib/apt/lists/*

# Python health endpoint dependencies
RUN pip install --no-cache-dir --break-system-packages \
    fastapi==0.116.1 \
    uvicorn[standard]==0.35.0

# Global Node tools
RUN npm install -g agent-browser @anthropic-ai/claude-code

# --- NanoClaw host ---
WORKDIR /app/nanoclaw
COPY . ./
RUN npm install --build-from-source=better-sqlite3
RUN npx tsc
# Build agent-runner in its expected location
WORKDIR /app/nanoclaw/container/agent-runner
RUN npm install
RUN npm run build
WORKDIR /app/nanoclaw

# --- Startup files ---
COPY capsule/startup.sh /app/startup.sh
COPY capsule/health_service.py /app/health_service.py
COPY capsule/.env /workspace/secrets/.env
RUN chmod +x /app/startup.sh

# Create claude user (non-root)
RUN useradd -m -s /bin/bash claude \
    && mkdir -p /workspace \
    && chown -R claude:claude /app /workspace /home/claude

WORKDIR /app/nanoclaw

EXPOSE 8080

ENTRYPOINT ["/app/startup.sh"]
