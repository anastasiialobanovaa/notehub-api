import { Joi, Segments } from 'celebrate';

export const updateMeSchema = {
  [Segments.BODY]: Joi.object({
    username: Joi.string().trim().min(1).max(64),
  }).min(1),
};
