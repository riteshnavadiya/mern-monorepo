import type { ApiFailure, ApiResponse } from "@repo/shared";

const apiBaseUrl = import.meta.env.VITE_API_BASE_URL ?? "http://localhost:4000/api";

async function parseJson<TData>(response: Response): Promise<ApiResponse<TData>> {
  const payload: unknown = await response.json();

  if (response.ok) {
    return payload as ApiResponse<TData>;
  }

  return payload as ApiFailure;
}

export async function apiGet<TData>(path: string): Promise<ApiResponse<TData>> {
  try {
    const response = await fetch(`${apiBaseUrl}${path}`, {
      headers: {
        Accept: "application/json"
      }
    });

    return parseJson<TData>(response);
  } catch {
    return {
      success: false,
      error: {
        code: "NETWORK_ERROR",
        message: "Unable to connect to the API."
      }
    };
  }
}
