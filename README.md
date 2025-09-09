Event → Queue → Push (Redis • Webhook • Firebase)

Tiny pipeline that ingests third-party webhooks, queues events in Redis, and pushes Firebase Cloud Messaging (FCM) notifications.
Includes a minimal Next.js admin dashboard to inspect & replay events.

✨ Features

✅ Accepts signed webhooks (HMAC-SHA256, timestamp validation, idempotency)

✅ Enqueues events in Redis Streams

✅ Worker processes events and sends Firebase Cloud Messaging (FCM) notifications

✅ Retries with exponential backoff & moves failures to DLQ

✅ Next.js Admin Dashboard to inspect, search & replay events

✅ Provides /api/health and /api/metrics endpoints

✅ Includes Jest unit tests + GitHub Actions CI workflow

🗂 Project Structure

.
├── pages/
│ ├── index.tsx # Landing page
│ ├── api/
│ │ ├── health.ts # Health check
│ │ ├── metrics.ts # Metrics counters
│ │ ├── webhook/order.created.ts # Webhook ingest
│ │ └── admin/
│ │ ├── events.ts # List/search events
│ │ └── replay.ts # Replay failed events
│ └── admin/events.tsx # Admin dashboard UI
│
├── src/lib/
│ ├── redis.ts # Redis client
│ ├── hmac.ts # Signature validation
│ ├── backoff.ts # Retry backoff logic
│ └── timestamp.ts # Timestamp helpers
│
├── worker.ts # Redis worker (FCM push sender)
├── tests/ # Jest test cases
├── .github/workflows/ci.yml # GitHub Actions CI
├── package.json
├── tsconfig.json
└── .env.example

⚡ Setup & Run
1. Install dependencies
npm install

2. Configure environment

Copy .env.example to .env and update values:

WEBHOOK_SECRET=mysecret123
REDIS_URL=redis://localhost:6379
FIREBASE_PROJECT_ID=...
FIREBASE_CLIENT_EMAIL=...
FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n"
FCM_DRY_RUN=true

3. Start Redis

Using Docker:

docker run -d --name redis -p 6379:6379 redis:7

4. Run the Next.js API & dashboard
npm run dev


Now open http://localhost:3000

Health: http://localhost:3000/api/health

Metrics: http://localhost:3000/api/metrics

Dashboard: http://localhost:3000/admin/events

5. Run worker
npm run worker

🧪 Tests

Run unit tests:

npm test


Covers:

✅ Signature verification

✅ Timestamp window validation

✅ Idempotency (duplicate event_id)

✅ Retry backoff calculation

📬 Example Webhook
curl -X POST http://localhost:3000/api/webhook/order.created \
  -H "Content-Type: application/json" \
  -H "X-Signature: <hmac_sha256>" \
  -H "X-Timestamp: <unix_seconds>" \
  -d '{
    "event_id": "evt_12345",
    "type": "order.created",
    "data": { "order_id": "ord_987", "userId": "user_42", "amount": 1599 }
  }'

📊 Metrics

received → valid webhooks enqueued

deduped → duplicate events ignored

sent → FCM pushes sent

failed → retries exhausted

dlq → events sent to Dead Letter Queue

🏗 Architecture
┌─────────────┐     ┌──────────────┐     ┌──────────┐
│  Webhook    │ --> │  API (Next)  │ --> │  Redis   │
│  (3rd party)│     │  Validate    │     │  Stream  │
└─────────────┘     └──────────────┘     └──────────┘
                                            │
                                            ▼
                                      ┌───────────┐
                                      │  Worker   │
                                      │  FCM Push │
                                      └───────────┘
                                            │
                                            ▼
                                     ┌─────────────┐
                                     │   Devices   │
                                     └─────────────┘

✅ CI/CD

GitHub Actions (.github/workflows/ci.yml) runs tests on:

Node.js 18.x

Node.js 20.x

👨‍💻 Author

Sachin Pandey
📧 Email: sachinharidawarpandey9090@gmail.com

🔗 GitHub: sachuu95
