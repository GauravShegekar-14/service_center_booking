import UserRepository from "../repositories/UserRepository.js";

class UserService {
  static async getAllUsers() {
    return await UserRepository.findAll();
  }
}

export default UserService;

