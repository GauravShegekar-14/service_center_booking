import User from '../models/User.js';
import { Op } from 'sequelize';

class UserRepository {
  // ✅ Create user with any fields including role_id
  async create(data) {
    return User.create({
      ...data, // spread all fields: name, email, password, phone, role_id, etc.
    });
  }

  // ✅ Find user by email
  async findByEmail(email) {
    return User.findOne({
      where: { email, deleted_at: { [Op.is]: null } },
    });
  }

  // ✅ Find user by ID
  async findById(id) {
    return User.findOne({
      where: { id, deleted_at: { [Op.is]: null } },
    });
  }

  // Add update method
async update(userId, data) {
    const user = await User.findOne({
      where: { id: userId, deleted_at: { [Op.is]: null } }
    });
    if (!user) return null;

    // ✅ only pick allowed fields
    const allowed = {};
    if (data?.name) allowed.name = data.name;
    if (data?.phone) allowed.phone = data.phone;
    if (data?.email) allowed.email = data.email;

    user.set(allowed);
    await user.save();

    return user;
  }
}


export default new UserRepository();
