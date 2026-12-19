import { Router } from 'express';
import { celebrate } from 'celebrate';
import { authenticate } from '../middleware/authenticate.js';
import { updateMeSchema } from '../validations/user.js';
import { getMe, updateMe } from '../controllers/userController.js';

const router = Router();

router.get('/users/me', authenticate, getMe);
router.patch('/users/me', authenticate, celebrate(updateMeSchema), updateMe);

export default router;
