import { Schema, model } from 'mongoose';
import { toJSONOptions } from '../utils/toJSON.js';

const userSchema = new Schema(
  {
    email: { type: String, required: true, unique: true, trim: true, lowercase: true },
    password: { type: String, required: true },
    username: { type: String, trim: true },
    avatar: { type: String, default: '' },
  },
  { timestamps: true },
);

// New users get the part of their email before "@" as the default username.
userSchema.pre('save', function () {
  if (!this.username) {
    this.username = this.email.split('@')[0];
  }
});

userSchema.set('toJSON', toJSONOptions(['password', 'id', 'createdAt', 'updatedAt']));

export const User = model('User', userSchema);
