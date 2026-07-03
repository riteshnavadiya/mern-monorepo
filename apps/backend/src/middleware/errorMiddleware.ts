import type { NextFunction, Request, Response } from "express";
import type { ApiFailure } from "@repo/shared";

import { logger } from "../config/logger.js";
import { AppError } from "../types/appError.js";

export function errorMiddleware(
  error: unknown,
  _request: Request,
  response: Response<ApiFailure>,
  _next: NextFunction
): void {
  if (error instanceof AppError) {
    response.status(error.statusCode).json({
      success: false,
      error: {
        code: error.code,
        message: error.message,
        details: error.details
      }
    });
    return;
  }

  logger.error("Unhandled API error", error);

  response.status(500).json({
    success: false,
    error: {
      code: "INTERNAL_SERVER_ERROR",
      message: "Something went wrong."
    }
  });
}
