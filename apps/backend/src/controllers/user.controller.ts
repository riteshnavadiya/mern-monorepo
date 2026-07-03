import type { NextFunction, Request, Response } from "express";
import type { ApiResponse, UserDto } from "@repo/shared";

import { userService } from "../services/user.service.js";

export async function listUsers(
  _request: Request,
  response: Response<ApiResponse<UserDto[]>>,
  next: NextFunction
): Promise<void> {
  try {
    const users = await userService.listUsers();

    response.status(200).json({
      success: true,
      data: users
    });
  } catch (error) {
    next(error);
  }
}
