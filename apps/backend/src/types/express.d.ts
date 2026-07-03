import type { UserDto } from "@repo/shared";

declare global {
  namespace Express {
    interface Request {
      user?: UserDto;
    }
  }
}

export {};
