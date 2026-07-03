import { Router } from "express";

import { listUsers } from "../controllers/user.controller.js";

export const userRoutes = Router();

userRoutes.get("/", listUsers);
