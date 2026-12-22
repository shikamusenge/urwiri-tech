# Urwiri Technologies website
## Run with Docker
Copy `.env.example` to `.env` and fill in the contact details and form endpoint. Then start the services:

    docker compose up -d --build

The app listens on host port 3000 so it can run behind the server's existing Caddy reverse proxy. Add the contents of `Caddyfile` to that Caddy instance's configuration. Point `urwiri.site` and `www.urwiri.site` DNS records to the server and allow inbound ports 80 and 443. The existing Caddy instance handles HTTPS certificates. App build values from `.env` are baked in, so rebuild after changing them.

For local development, run `npm run dev` and open http://localhost:3000.

## Run without Docker (Node.js 20+)
    cp .env.example .env.local
    npm install && npm run dev

App links default to https://imihanda.urwiri.site and https://iot.urwiri.site.
