import { Router } from "express";

import { healthRoutes } from "./health.routes.js";
import { userRoutes } from "./user.routes.js";

export const apiRoutes = Router();

apiRoutes.use("/health", healthRoutes);
apiRoutes.use("/users", userRoutes);
