# CloudPulse

An API uptime, latency and incident monitor. Teams add their API endpoints, CloudPulse checks them on a schedule, shows whether each one is Healthy, Degraded or Down, and keeps a history of incidents.

## Features
- Endpoint CRUD with validation (valid URL, allowed method, timeout and interval ranges, private/internal IPs blocked)
- Scheduler (node-cron) checks active endpoints with fetch + AbortController; handles timeouts, DNS failures and unexpected status codes; no overlapping runs
- Incident logic: 3 consecutive failures open an incident, the first success resolves it; slow responses mark an endpoint Degraded
- 24-hour uptime % and average latency (MongoDB aggregation pipeline)
- Check logs auto-delete after 7 days (TTL index)
- React dashboard: status badges, uptime cards, latency bar chart (Recharts), incident list, endpoint form
- Seed script with one healthy and one deliberately failing endpoint

## Technologies
MongoDB + Mongoose, Express.js, React (Vite), Node.js, node-cron, Recharts, Jest, Supertest, mongodb-memory-server.

## Architecture
```
React (Vite)  --/api-->  Express routes -> controllers -> models (Mongoose) -> MongoDB
                                  ^
node-cron scheduler -> checker (fetch) -> CheckLog + incidentService -> Endpoint / Incident
```
- `backend/src/models`: Endpoint, CheckLog (7-day TTL), Incident
- `backend/src/services`: checker, incidentService, statsService (core logic)
- `backend/src/scheduler.js`: decides which endpoints are due, prevents overlapping checks
- `backend/src/middleware/errorHandler.js`: one central place for error responses
- `frontend/src`: components and a small API layer (`api.js`)

## Setup
Requirements: Node 20+, a MongoDB Atlas free cluster (or local MongoDB).
```bash
git clone https://github.com/yathireddi/cloudpulse.git
cd cloudpulse/backend && npm install
cp .env.example .env        # then put your MONGODB_URI in .env
cd ../frontend && npm install
```

## Run
```bash
# terminal 1
cd backend && npm run seed && npm run dev     # API on http://localhost:5000
# terminal 2
cd frontend && npm run dev                    # app on http://localhost:5173
```
Tests: `cd backend && npm test` (uses an in-memory MongoDB, no Atlas needed; first run downloads a MongoDB binary).

## API
| Method | Path | Purpose |
|---|---|---|
| GET/POST | /api/endpoints | list / create |
| GET/PUT/DELETE | /api/endpoints/:id | read / update / delete |
| GET | /api/endpoints/:id/logs?limit=50 | recent check logs |
| GET | /api/incidents?status=open | incidents |
| GET | /api/stats | 24h uptime and latency per endpoint |

## Screenshots
TODO: add dashboard screenshots or a short demo link here.

## Known limitations
- No alerts (email/Slack): incidents are only visible in the dashboard
- No authentication: anyone with the URL can manage endpoints
- Dashboard uses polling (every 10 s), not websockets
- Limited number of endpoints: one process checks everything, so it suits tens of endpoints, not thousands
- Private-IP blocking checks the URL text only; a public hostname that resolves to a private IP is not caught

## AI development experience (Code0)
TODO: write in your own words how you used the Code0 VS Code extension overall.

## Code0 tasks (3-5)
TODO: for each task write: what you asked, what Code0 suggested, what you verified yourself, final outcome.
