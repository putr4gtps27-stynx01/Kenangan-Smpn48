#!/bin/bash
cd /home/runner/workspace
while true; do
  PORT=8080 node --enable-source-maps /home/runner/workspace/artifacts/api-server/dist/index.cjs
  echo "[restart] API server exited with code $?, restarting in 1s..."
  sleep 1
done
