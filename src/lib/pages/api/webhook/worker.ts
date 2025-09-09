import Redis from "ioredis";

const redis = new Redis(process.env.REDIS_URL || "redis://localhost:6379");

const STREAM = "orders-stream";
const GROUP = "orders-group";
const CONSUMER = "worker-1";
const DLQ = "orders-dlq";

// exponential backoff: 1s, 4s, 10s
const backoffs = [1000, 4000, 10000];

async function ensureGroup() {
  try {
    await redis.xgroup("CREATE", STREAM, GROUP, "0", "MKSTREAM");
    console.log("Consumer group created");
  } catch (err: any) {
    if (!err.message.includes("BUSYGROUP")) {
      console.error("Group creation error", err);
    }
  }
}

async function processEntry(id: string, fields: Record<string, string>) {
  const eventId = fields.event_id;
  const body = Buffer.from(fields.body, "base64").toString("utf8");
  const payload = JSON.parse(body);

  // Enrich userId → device token
  const token = await redis.get(`fcm:token:${payload.data.userId}`);

  const message = {
    token: token || undefined,
    topic: token ? undefined : "orders",
    notification: {
      title: "New Order",
      body: `Order ${payload.data.order_id} placed by ${payload.data.userId}`,
    },
  };

  // Simulate FCM send with retries
  let success = false;
  for (let attempt = 0; attempt < backoffs.length; attempt++) {
    try {
      if (process.env.FCM_DRY_RUN === "true") {
        console.log("[DRY_RUN] FCM payload:", message);
      } else {
        // TODO: integrate firebase-admin here
      }
      success = true;
      await redis.hset(`event:status:${eventId}`, "status", "sent");
      await redis.incr("metrics:sent");
      break;
    } catch (err) {
      console.error("Send error", err);
      await new Promise(r => setTimeout(r, backoffs[attempt]));
    }
  }

  if (!success) {
    await redis.xadd(DLQ, "*", "event_id", eventId, "body", fields.body);
    await redis.hset(`event:status:${eventId}`, "status", "failed");
    await redis.incr("metrics:failed");
    await redis.incr("metrics:dlq");
  }
}

async function run() {
  await ensureGroup();
  console.log("Worker started, waiting for events...");

  while (true) {
    try {
      const resp = await redis.xreadgroup(
        "GROUP", GROUP, CONSUMER,
        "BLOCK", 5000,
        "COUNT", 1,
        "STREAMS", STREAM, ">"
      );

      if (!resp) continue;

      for (const [, entries] of resp) {
        for (const [id, fieldsArr] of entries) {
          const fields: Record<string, string> = {};
          for (let i = 0; i < fieldsArr.length; i += 2) {
            fields[fieldsArr[i]] = fieldsArr[i + 1];
          }
          await processEntry(id, fields);
          await redis.xack(STREAM, GROUP, id);
        }
      }
    } catch (err) {
      console.error("Worker error", err);
    }
  }
}

run().catch(err => {
  console.error("Fatal worker error", err);
  process.exit(1);
});
