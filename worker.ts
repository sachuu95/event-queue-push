import "dotenv/config";
import admin from "firebase-admin";
import redis from "./src/lib/redis";

const STREAM = "orders-stream";
const GROUP = "orders-consumers";
const CONSUMER = process.env.CONSUMER_NAME || "worker-1";
const DLQ = "orders-dlq";
const RETRY_ZSET = "orders-retry";
const FCM_DRY_RUN = String(process.env.FCM_DRY_RUN || "true") === "true";

if (!FCM_DRY_RUN && !admin.apps.length) {
  admin.initializeApp({
    credential: admin.credential.cert({
      projectId: process.env.FIREBASE_PROJECT_ID || "",
      clientEmail: process.env.FIREBASE_CLIENT_EMAIL || "",
      privateKey: (process.env.FIREBASE_PRIVATE_KEY || "").replace(/\\n/g, "\n"),
    }),
  });
}

async function ensureGroup() {
  try {
    await redis.xgroup("CREATE", STREAM, GROUP, "$", "MKSTREAM");
    console.log("XGROUP created");
  } catch (e: any) {
    if (!/BUSYGROUP/.test(String(e))) console.warn("xgroup exists");
  }
}

function parseFields(fields: any[]) {
  const o: any = {};
  for (let i = 0; i < fields.length; i += 2) o[fields[i]] = fields[i + 1];
  return o;
}

function getBackoffSeconds(attempts: number) {
  if (attempts <= 1) return 1;
  if (attempts === 2) return 4;
  return 10;
}

async function sendFcm(token: string | null, title: string, body: string) {
  const payload = { notification: { title, body } } as any;
  if (FCM_DRY_RUN) {
    console.log("[DRY_RUN] FCM payload:", { token, title, body });
    return;
  }
  if (token) {
    const res = await admin.messaging().sendToDevice(token, payload);
    if ((res as any).failureCount && (res as any).failureCount > 0) throw new Error("fcm device send failed");
  } else {
    await admin.messaging().sendToTopic("orders", payload);
  }
}

async function processEntry(id: string, fieldsArr: any[]) {
  const fields = parseFields(fieldsArr);
  const eventId = fields.event_id || `id-${id}`;
  await redis.hset(`event:status:${eventId}`, "status", "processing", "processing_at", String(Date.now()));

  try {
    const raw = Buffer.from(fields.body, "base64").toString("utf8");
    const payload = JSON.parse(raw);
    const userId = payload.data?.userId;
    const orderId = payload.data?.order_id;

    const token = await redis.get(`fcm:token:${userId}`);
    await sendFcm(token || null, "New Order", `Order ${orderId} placed by ${userId}`);

    await redis.hset(`event:status:${eventId}`, "status", "sent", "sent_at", String(Date.now()));
    await redis.incr("metrics:sent");
    await redis.xack(STREAM, GROUP, id);
    await redis.xdel(STREAM, id);
  } catch (err) {
    console.error("processing error", err);
    const attempts = await redis.incr(`event:attempts:${eventId}`);
    if (attempts === 1) await redis.expire(`event:attempts:${eventId}`, 24 * 3600);

    if (attempts >= 3) {
      await redis.xadd(DLQ, "*", "event_id", eventId, "body", (fields as any).body || "", "failed_at", String(Date.now()));
      await redis.hset(`event:status:${eventId}`, "status", "failed", "failed_at", String(Date.now()));
      await redis.incr("metrics:dlq");
      await redis.xack(STREAM, GROUP, id);
      await redis.xdel(STREAM, id);
    } else {
      const backoff = getBackoffSeconds(attempts);
      const next = Math.floor(Date.now() / 1000) + backoff;
      await redis.zadd(RETRY_ZSET, next, `${id}|${eventId}|${Date.now()}`);
      await redis.hset(`event:status:${eventId}`, "status", "scheduled_retry", "retry_at", String(next));
      await redis.xack(STREAM, GROUP, id);
      await redis.xdel(STREAM, id);
    }
    await redis.incr("metrics:failed");
  }
}

async function processRetries() {
  const now = Math.floor(Date.now() / 1000);
  const items = await redis.zrangebyscore(RETRY_ZSET, 0, now, "LIMIT", 0, 10);
  if (!items || items.length === 0) return;
  for (const it of items) {
    const parts = it.split("|");
    const eventId = parts[1];
    const raw = await redis.get(`event:raw:${eventId}`);
    if (raw) {
      await redis.xadd(STREAM, "*", "event_id", eventId, "type", "order.created", "body", raw, "retried_at", String(Date.now()));
      await redis.hset(`event:status:${eventId}`, "status", "queued", "updated_at", String(Date.now()));
    }
    await redis.zrem(RETRY_ZSET, it);
  }
}

async function run() {
  await ensureGroup();
  console.log("Worker started");
  while (true) {
    try {
      const resp: any = await redis.xreadgroup("GROUP", GROUP, CONSUMER, "COUNT", 5, "BLOCK", 5000, "STREAMS", STREAM, ">");
      if (!resp) {
        await processRetries();
        continue;
      }
      for (const [, entries] of resp) {
        for (const [id, fields] of entries) {
          await processEntry(id, fields);
        }
      }
    } catch (e) {
      console.error("worker loop error", e);
      await new Promise((r) => setTimeout(r, 2000));
    }
  }
}

run().catch((e) => { console.error(e); process.exit(1); });
