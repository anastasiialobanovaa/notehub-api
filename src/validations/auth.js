import { Joi, Segments } from 'celebrate';

const credentials = {
  [Segments.BODY]: Joi.object({
    email: Joi.string().email().max(254).required(),
    password: Joi.string().min(8).max(128).required(),
  }),
};

export const registerSchema = credentials;
export const loginSchema = credentials;
