import { createServer } from "node:http";

import { createApp } from "./app.js";
import { env } from "./config/env.js";
import { logger } from "./config/logger.js";
import { sequelize } from "./database/sequelize.js";

async function bootstrap(): Promise<void> {
  await sequelize.authenticate();

  const app = createApp();
  const server = createServer(app);

  server.listen(env.port, () => {
    logger.info(`API server listening on port ${env.port}`);
  });
}

bootstrap().catch((error: unknown) => {
  logger.error("Failed to start API server", error);
  process.exit(1);
});
