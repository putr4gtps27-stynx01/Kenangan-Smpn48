import app from "./app";
import { logger } from "./lib/logger";

const rawPort = process.env["PORT"];
if (!rawPort) throw new Error("PORT environment variable is required.");
const port = Number(rawPort);
if (Number.isNaN(port) || port <= 0) throw new Error(`Invalid PORT: "${rawPort}"`);

const server = app.listen(port, () => {
  logger.info({ port }, "Server listening");
});

// Ensure event loop stays alive
server.ref?.();

// Keep the process from exiting due to pg pool idle timeouts draining the loop
const keepAlive = setInterval(() => {}, 1 << 30);
keepAlive.unref?.();
keepAlive.ref?.();

process.on("SIGTERM", () => {
  logger.info("SIGTERM received, shutting down");
  server.close(() => {
    clearInterval(keepAlive);
    process.exit(0);
  });
});

process.on("SIGINT", () => {
  logger.info("SIGINT received, shutting down");
  server.close(() => {
    clearInterval(keepAlive);
    process.exit(0);
  });
});
