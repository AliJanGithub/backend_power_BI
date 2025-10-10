import express from 'express';
import * as authController from '../controllers/auth.controller.js';
import { authenticate } from '../middlewares/auth.middleware.js';
import { validate } from '../middlewares/validate.middleware.js';
import { loginValidation, acceptInviteValidation } from '../utils/validators.js';
import { body } from 'express-validator';

const router = express.Router();

router.post('/login', loginValidation, validate, authController.login);

router.post(
  '/refresh',
  [body('refreshToken').notEmpty().withMessage('Refresh token is required')],
  validate,
  authController.refresh
);

router.post('/logout', authController.logout);

router.post('/accept-invite', acceptInviteValidation, validate, authController.acceptInvite);

router.get('/me', authenticate, authController.me);

export default router;
