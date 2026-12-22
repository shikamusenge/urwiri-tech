# Urwiri Technologies website
## Run with Docker
Copy `.env.example` to `.env` and fill in the contact details and form endpoint. Then start the services:

    docker compose up -d --build

Caddy serves `urwiri.site` and `www.urwiri.site` over HTTPS and proxies requests to the Next.js app. Point both DNS records to this server and allow inbound ports 80 and 443. Caddy obtains and renews TLS certificates automatically. App build values from `.env` are baked in, so rebuild after changing them.

For local development, run `npm run dev` and open http://localhost:3000.

## Run without Docker (Node.js 20+)
    cp .env.example .env.local
    npm install && npm run dev

App links default to https://imihanda.urwiri.site and https://iot.urwiri.site.
