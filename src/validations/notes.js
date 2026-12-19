import { Joi, Segments } from 'celebrate';
import { isValidObjectId } from 'mongoose';
import { TAGS } from '../constants/tags.js';

const objectId = Joi.string().custom((value, helpers) =>
  isValidObjectId(value) ? value : helpers.message('Invalid note id'),
);

export const noteIdSchema = {
  [Segments.PARAMS]: Joi.object({ id: objectId.required() }),
};

export const getNotesSchema = {
  [Segments.QUERY]: Joi.object({
    page: Joi.number().integer().min(1).default(1),
    perPage: Joi.number().integer().min(1).max(100).default(12),
    search: Joi.string().trim().allow('').max(200),
    tag: Joi.string().valid(...TAGS),
  }),
};

export const createNoteSchema = {
  [Segments.BODY]: Joi.object({
    title: Joi.string().trim().min(1).max(100).required(),
    content: Joi.string().allow('').max(10000),
    tag: Joi.string().valid(...TAGS),
  }),
};

export const updateNoteSchema = {
  ...noteIdSchema,
  [Segments.BODY]: Joi.object({
    title: Joi.string().trim().min(1).max(100),
    content: Joi.string().allow('').max(10000),
    tag: Joi.string().valid(...TAGS),
  }).min(1),
};
