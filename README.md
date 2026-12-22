# Urwiri Technologies website
## Run with Docker
    cp .env.example .env    # fill in contacts and form endpoint
    docker compose up -d --build
Open http://localhost:3000. Rebuild after changing .env (values are baked in at build time).

## Run without Docker (Node.js 20+)
    cp .env.example .env.local
    npm install && npm run dev

App links default to https://imihanda.urwiri.site and https://iot.urwiri.site.
