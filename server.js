import express from "express";
import path from "path";
import { fileURLToPath } from "url";

import config from "./config/index.js";
import logger from "./utils/logger.js";

import corsMiddleware from "./middleware/cors.middleware.js";
import requestLogger from "./middleware/logger.middleware.js";
import errorHandler from "./middleware/errorHandler.middleware.js";
import notFound from "./middleware/notFound.middleware.js";
import { apiLimiter } from "./middleware/rateLimit.middleware.js";

import apiRoutes from "./routes/index.js";
import healthRoutes from "./routes/health.routes.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const app = express();

app.use(corsMiddleware);
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(requestLogger);

app.use("/health", healthRoutes);
app.use("/api", apiLimiter, apiRoutes);

app.use(express.static(path.join(__dirname, "build")));

app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "build", "index.html"));
});

app.use(notFound);
app.use(errorHandler);

const server = app.listen(config.port, () => {
  logger.info(`Server      : http://localhost:${config.port}`);
  logger.info(`API         : http://localhost:${config.port}/api`);
  import('./utils/fee.js').then(({ computeFee }) => {
    computeFee(config.fee.defaultAmount, config.fee.defaultPercentage);
  }).catch(() => {
    logger.warn('');
  });
});

server.on("error", (err) => {
  if (err.code === "EADDRINUSE") {
    logger.error(`Port ${config.port} is already in use.`);
    logger.error("Set a different port via PORT= environment variable.");
    process.exit(1);
  } else {
    throw err;
  }
});

export default app;