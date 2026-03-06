import express from "express";
import cors from "cors";
import { createExpressMiddleware } from "@trpc/server/adapters/express";
import { appRouter } from "./router.js";

const app = express();
app.use(cors());

app.use(
  "/trpc",
  createExpressMiddleware({
    router: appRouter,
  })
);

const port = process.env.PORT ?? 3001;
app.listen(port, () => {
  console.log(`tRPC server listening on http://localhost:${port}`);
});
