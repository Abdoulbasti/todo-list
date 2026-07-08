#!/usr/bin/env bash
set -e

# Build TypeScript
echo "Building..."
npm run build

# Start the server in background and capture its PID
node dist/index.js &
SERVER_PID=$!

# Cleanup function — always kill server on exit (success, failure, or interrupt)
cleanup() { kill $SERVER_PID 2>/dev/null || true; }
trap cleanup EXIT

# Wait for the server to listen on port 3000 (max 6s)
echo "Attente du serveur sur le port 3000..."
for i in {1..30}; do
  if curl -sf http://localhost:3000/api/users/1 -o /dev/null 2>&1; then
    echo "Serveur pret sur le port 3000"
    break
  fi
  if [ $i -eq 30 ]; then
    echo "Timeout : le serveur n'ecoute pas sur le port 3000"
    exit 1
  fi
  sleep 0.2
done

# Run the Postman collection with Newman
newman run postman/todolist-api.collection.json
