import express from "express";
import { randomUUID } from "crypto";
import { STREAM, WORKER_ONE_GROUP, WORKER_TWO_GROUP } from "../shared/constants.js";
import { redisClient } from "../shared/redis.js";

const app = express();
app.use(express.json());

app.post("/enqueue", async (req, res) => {
    const { count } = req.body;
  
    if (Number.isNaN(count)) {
      return res.status(400).json({
        error: "count must be a number"
      });
    }
  
    try {
      const ids = [];

      for (let i = 0; i < count; i++) {
        const id = await redisClient.xAdd(
          STREAM,
          "*",
          {
            id: randomUUID(),
            payload: `test at ${Date.now()}`,
            createdAt: Date.now().toString()
          }
        );

        ids.push(id);
      }
  
      res.json({
        queued: ids.length,
        ids
      });
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: "Failed to enqueue items" });
    }
  });
  
  app.listen(3000, () => {
    console.log("API running on http://localhost:3000");
  });


app.get("/lag", async(_, res) => {
  // XPENDING returns summary info for the group
  const [workerOneLag, workerTwoLag] = await Promise.all([
    redisClient.xPending(STREAM, WORKER_ONE_GROUP), 
    redisClient.xPending(STREAM, WORKER_TWO_GROUP)
  ]);

  res.json({
    lag: {
      workerOne: workerOneLag,
      workerTwo: workerTwoLag
    },
  });
});