import type { Request, Response } from "express";
import type { ApiResponse, HealthCheckResponse } from "@repo/shared";

export function getHealth(_request: Request, response: Response<ApiResponse<HealthCheckResponse>>): void {
  response.status(200).json({
    success: true,
    data: {
      service: "backend",
      status: "ok",
      timestamp: new Date().toISOString()
    }
  });
}
