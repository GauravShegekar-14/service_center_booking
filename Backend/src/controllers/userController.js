import UserService from '../services/UserService.js';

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
