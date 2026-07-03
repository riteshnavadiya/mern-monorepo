import { Sequelize } from "sequelize";

import { env } from "../config/env.js";

export const sequelize = new Sequelize(env.database.name, env.database.user, env.database.password, {
  host: env.database.host,
  port: env.database.port,
  dialect: "postgres",
  logging: env.nodeEnv === "development" ? console.log : false,
  dialectOptions: env.database.ssl
    ? {
        ssl: {
          require: true,
          rejectUnauthorized: false
        }
      }
    : undefined,
  define: {
    underscored: true,
    timestamps: true
  }
});
