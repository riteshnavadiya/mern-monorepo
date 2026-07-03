export type ApiSuccess<TData> = {
  success: true;
  data: TData;
  message?: string;
};

export type ApiFailure = {
  success: false;
  error: {
    code: string;
    message: string;
    details?: unknown;
  };
};

export type ApiResponse<TData> = ApiSuccess<TData> | ApiFailure;

export type HealthCheckResponse = {
  service: string;
  status: "ok";
  timestamp: string;
};

export type UserRole = "admin" | "user";

export type UserDto = {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  createdAt: string;
  updatedAt: string;
};
