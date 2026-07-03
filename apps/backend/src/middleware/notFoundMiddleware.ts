import type { Request, Response } from "express";
import type { ApiFailure } from "@repo/shared";

export function notFoundMiddleware(request: Request, response: Response<ApiFailure>): void {
  response.status(404).json({
    success: false,
    error: {
      code: "NOT_FOUND",
      message: `Route ${request.method} ${request.path} was not found.`
    }
  });
}
