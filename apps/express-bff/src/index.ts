import express from "express";
import cors from "cors";
import helmet from "helmet";
import rpcRoutes from "./routes/rpc";
import { expressConnectMiddleware } from "@connectrpc/connect-express";

async function main() {
  const app = express();

  // Middleware
  app.use(helmet());
  app.use(
    cors({
      origin: true, // Allow all origins in development
      credentials: true,
    })
  );

  // Health check endpoint
  app.get("/health", (req, res) => {
    res.json({ status: "ok", service: "express-bff" });
  });

  app.use(
    expressConnectMiddleware({
      routes: (router) => {
        rpcRoutes(router);
        return router;
      },
    })
  );

  // Start Express server
  const port = process.env.PORT || 3001;
  app.listen(port, () => {
    console.log(`🚀 BFF 서버가 http://localhost:${port} 에서 실행중입니다`);
  });
}

main().catch((error) => {
  console.error("Failed to start Express BFF:", error);
  process.exit(1);
});
