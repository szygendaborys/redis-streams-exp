import { CONSUMER_PREFIX, WORKER_ONE_GROUP, STREAM } from "../shared/constants.js";
import { redisClient } from "../shared/redis.js";
import { delay } from "../shared/common.js";

const CONSUMER = `${CONSUMER_PREFIX}-${WORKER_ONE_GROUP}-${process.pid}`;

// Create consumer group (safe to retry)
try {
  await redisClient.xGroupCreate(STREAM, WORKER_ONE_GROUP, "0", { MKSTREAM: true });
  console.log("Consumer group created");
} catch (err) {
  if (!err.message.includes("BUSYGROUP")) {
    throw err;
  }
}

console.log("Worker started:", CONSUMER);

while (true) {
  const response = await redisClient.xReadGroup(
    WORKER_ONE_GROUP,
    CONSUMER,
    { key: STREAM, id: ">" },
    { BLOCK: 5000, COUNT: 5 }
  );

  if (!response) {
    await delay(5_000);
    continue;
  };

  for (const msg of response[0].messages) {
    console.log("Processing:", msg.id, msg.message);

    // simulate work
    await delay(1_000);

    await redisClient.xAck(STREAM, WORKER_ONE_GROUP, msg.id);
  }
}