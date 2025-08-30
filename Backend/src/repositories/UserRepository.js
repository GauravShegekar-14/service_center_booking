import User from '../models/User.js';
import { Op } from 'sequelize';

class UserRepository {
  async create(data) {
    return User.create(data);
  }

  async findByEmail(email) {
    return User.findOne({
      where: { email, deleted_at: { [Op.is]: null } }
    });
  }

  async findById(id) {
    return User.findOne({
      where: { id, deleted_at: { [Op.is]: null } }
    });
  }
}

export default new UserRepository();
