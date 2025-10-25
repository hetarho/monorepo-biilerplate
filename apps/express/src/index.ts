import express from "express";
import cors from "cors";
import helmet from "helmet";
import service1rpc from "./routes/service1rpc";
import service2rpc from "./routes/service2rpc";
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
  app.use(express.json());
  app.use(express.raw({ type: "application/grpc-web+proto" }));

  // Health check endpoint
  app.get("/health", (req, res) => {
    res.json({ status: "ok", service: "express" });
  });

  app.use(
    expressConnectMiddleware({
      routes: (router) => {
        service1rpc(router);
        service2rpc(router);
        return router;
      },
    })
  );

  // Start Express server
  const port = process.env.PORT || 3002;
  app.listen(port, () => {
    console.log(`🚀 서버가 http://localhost:${port} 에서 실행중입니다`);
  });
}

main().catch((error) => {
  console.error("Failed to start Express server:", error);
  process.exit(1);
});
