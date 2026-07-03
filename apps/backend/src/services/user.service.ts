import type { UserDto } from "@repo/shared";

import { UserModel } from "../models/index.js";

function toUserDto(user: UserModel): UserDto {
  return {
    id: user.id,
    email: user.email,
    name: user.name,
    role: user.role,
    createdAt: user.createdAt.toISOString(),
    updatedAt: user.updatedAt.toISOString()
  };
}

export const userService = {
  async listUsers(): Promise<UserDto[]> {
    const users = await UserModel.findAll({
      order: [["createdAt", "DESC"]]
    });

    return users.map(toUserDto);
  }
};
