import { Router } from 'express';
import { z } from 'zod';
import { validate } from '../middlewares/validate.js';
import { register, login, logout, getProfile, updateProfile    } from '../controllers/userController.js';
import { authMiddleware } from '../middlewares/authMiddleware.js';

const router = Router();

const registerSchema = z.object({
  name: z.string().min(2).max(100),
  email: z.string().email(),
  password: z.string().min(8).max(128),
  phone: z.string().min(7).max(20).optional()
});

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8).max(128)
});

router.post('/auth/register', validate(registerSchema), register);
router.post('/auth/login', validate(loginSchema), login);
router.post('/logout', authMiddleware, logout); // user must be logged in
router.get('/profile', authMiddleware, getProfile);
router.put('/update_profile', authMiddleware, updateProfile);

export default router;
