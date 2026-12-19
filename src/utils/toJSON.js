// Exposes `id` instead of `_id` and hides internal fields in API responses.
export const toJSONOptions = (hidden = []) => ({
  virtuals: true,
  versionKey: false,
  transform: (_doc, ret) => {
    delete ret._id;
    for (const field of hidden) delete ret[field];
    return ret;
  },
});
