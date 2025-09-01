import bcrypt from 'bcryptjs';
import { randomUUID } from 'crypto';
import UserRepo from '../repositories/UserRepository.js';
import { generateToken } from '../utils/generateToken.js';
import sequelize from '../config/db.js'; // import your sequelize instance

class UserService {
  async register({ name, email, password, phone }) {
    // 1️⃣ Check if user already exists
    const existing = await UserRepo.findByEmail(email);
    if (existing) {
      const err = new Error('Email already in use');
      err.status = 409;
      throw err;
    }

    // 2️⃣ Hash password
    const hash = await bcrypt.hash(password, 10);

    // 3️⃣ Get role_id for 'user'
    const [role] = await sequelize.query(
      "SELECT id FROM roles WHERE name = 'user' LIMIT 1;"
    );

    if (!role || role.length === 0) {
      throw new Error("Default role 'user' not found");
    }
    const roleId = role[0].id;

    // 4️⃣ Create user
    const user = await UserRepo.create({
      id: randomUUID(),
      name,
      email,
      password: hash,
      phone,
      role_id: roleId, // assign role_id here
    });

    // 5️⃣ Generate token
    const token = generateToken(user);

    return {
      user: { id: user.id, name: user.name, email: user.email, phone: user.phone, role_id: roleId },
      token
    };
  }

  async login({ email, password }) {
    const user = await UserRepo.findByEmail(email);
    if (!user) {
      const err = new Error('Invalid credentials');
      err.status = 401;
      throw err;
    }

    const ok = await bcrypt.compare(password, user.password);
    if (!ok) {
      const err = new Error('Invalid credentials');
      err.status = 401;
      throw err;
    }

    const token = generateToken(user);
    return {
      user: { id: user.id, name: user.name, email: user.email, phone: user.phone, role_id: user.role_id },
      token
    };
  }

  // Get user by ID
async getById(userId) {
  const user = await UserRepo.findById(userId);
  if (!user) {
    const err = new Error('User not found');
    err.status = 404;
    throw err;
  }
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    phone: user.phone,
    role_id: user.role_id
  };
}

// Update user profile
 async update(userId, data) {
    if (!data) {
      const err = new Error("No data provided");
      err.status = 400;
      throw err;
    }

    try {
      const user = await UserRepo.update(userId, data);
      if (!user) {
        const err = new Error("User not found");
        err.status = 404;
        throw err;
      }

      return {
        id: user.id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        role_id: user.role_id,
      };
    } catch (err) {
      if (err.name === "SequelizeUniqueConstraintError") {
        const error = new Error("Email already in use");
        error.status = 409;
        throw error;
      }
      throw err;
    }
  }
}


export default new UserService();
