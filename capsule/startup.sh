#!/usr/bin/env bash
set -euo pipefail

export PORT="${PORT:-8080}"

# Symlink secrets .env into nanoclaw working directory so readEnvFile() picks it up
if [ -f /workspace/secrets/.env ]; then
    ln -sf /workspace/secrets/.env /app/nanoclaw/.env
fi

# Start health endpoint in background
uvicorn health_service:app --app-dir /app --host 0.0.0.0 --port "${PORT}" &

# Launch NanoClaw as main process
exec node dist/index.js
