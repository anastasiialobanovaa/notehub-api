import { Schema, model } from 'mongoose';
import { TAGS } from '../constants/tags.js';
import { toJSONOptions } from '../utils/toJSON.js';

const noteSchema = new Schema(
  {
    title: { type: String, required: true, trim: true },
    content: { type: String, default: '', trim: true },
    tag: { type: String, enum: TAGS, default: 'Todo' },
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  },
  { timestamps: true },
);

noteSchema.index({ userId: 1, updatedAt: -1 });

noteSchema.set('toJSON', toJSONOptions(['userId']));

export const Note = model('Note', noteSchema);
