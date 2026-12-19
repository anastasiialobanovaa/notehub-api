import { Router } from 'express';
import { celebrate } from 'celebrate';
import { loginSchema, registerSchema } from '../validations/auth.js';
import {
  login,
  logout,
  refreshSession,
  register,
} from '../controllers/authController.js';

const router = Router();

router.post('/auth/register', celebrate(registerSchema), register);
router.post('/auth/login', celebrate(loginSchema), login);
router.post('/auth/logout', logout);
router.get('/auth/session', refreshSession);
router.post('/auth/refresh', refreshSession);

export default router;
