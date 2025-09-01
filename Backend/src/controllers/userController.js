import UserService from '../services/UserService.js';
import { authMiddleware } from '../middlewares/authMiddleware.js';
export const register = async (req, res, next) => {
  try {
    const result = await UserService.register(req.validated);
    return res.status(201).json({ message: 'Registered successfully', ...result });
  } catch (err) {
    next(err);
  }
};

export const login = async (req, res, next) => {
  try {
    const result = await UserService.login(req.validated);
    return res.status(200).json({ message: 'Logged in', ...result });
  } catch (err) {
    next(err);
  }
};

export const logout = async (req, res, next) => {
  try {
    // For JWT: client can simply delete the token. Server-side blacklist optional.
    return res.status(200).json({ message: 'Logged out successfully' });
  } catch (err) {
    next(err);
  }
};

export const getProfile = async (req, res, next) => {
  try {
    const user = await UserService.getById(req.user.id); // req.user comes from authMiddleware
    return res.status(200).json({ user });
  } catch (err) {
    next(err);
  }
};



export const updateProfile = async (req, res, next) => {
  try {
    const data = req.validated || req.body;  // <-- fallback
    if (!data || Object.keys(data).length === 0) {
      return res.status(400).json({ message: "No data provided" });
    }

    const updatedUser = await UserService.update(req.user.id, data);
    return res.status(200).json({
      message: "Profile updated",
      user: updatedUser
    });
  } catch (err) {
    next(err);
  }
};
