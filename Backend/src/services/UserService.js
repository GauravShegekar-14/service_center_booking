import bcrypt from 'bcryptjs';
import { randomUUID } from 'crypto';
import UserRepo from '../repositories/UserRepository.js';
import { generateToken } from '../utils/generateToken.js';

class UserService {
  async register({ name, email, password, phone }) {
    const existing = await UserRepo.findByEmail(email);
    if (existing) {
      const err = new Error('Email already in use');
      err.status = 409;
      throw err;
    }

    const hash = await bcrypt.hash(password, 10);
    const user = await UserRepo.create({
      id: randomUUID(),     // because your PK is a string
      name,
      email,
      password: hash,
      phone
    });

    const token = generateToken(user);
    return {
      user: { id: user.id, name: user.name, email: user.email, phone: user.phone },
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
      user: { id: user.id, name: user.name, email: user.email, phone: user.phone },
      token
    };
  }
}

export default new UserService();
