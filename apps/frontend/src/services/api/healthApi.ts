import type { ApiResponse, HealthCheckResponse } from "@repo/shared";

import { apiGet } from "./client";

export function getHealthCheck(): Promise<ApiResponse<HealthCheckResponse>> {
  return apiGet<HealthCheckResponse>("/health");
}
