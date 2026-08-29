import { UserRepository } from "../repositories/user.repository.js";
import { USER_ROLES } from "../constants/index.js";
import {
  UserNotFoundError,
  DuplicateEmailError,
  InvalidRoleError,
} from "../errors/domain.errors.js";

const userRepository = new UserRepository();

export class UserService {
  async getAllUsers() {
    return await userRepository.getAll();
  }

  async getUserById(id) {
    const user = await userRepository.getById(id);
    if (!user) throw new UserNotFoundError();
    return user;
  }

  async createUser(data) {
    const existing = await userRepository.getByEmail(data.email);
    if (existing) throw new DuplicateEmailError();

    if (data.role && !Object.values(USER_ROLES).includes(data.role)) {
      throw new InvalidRoleError(Object.values(USER_ROLES));
    }

    return await userRepository.create(data);
  }

  async updateUser(id, data) {
    await this.getUserById(id);

    if (data.role && !Object.values(USER_ROLES).includes(data.role)) {
      throw new InvalidRoleError(Object.values(USER_ROLES));
    }

    return await userRepository.update(id, data);
  }

  async deleteUser(id) {
    await this.getUserById(id);
    return await userRepository.delete(id);
  }
}
