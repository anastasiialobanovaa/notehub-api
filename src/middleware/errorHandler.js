import { isCelebrateError } from 'celebrate';
import { HttpError } from 'http-errors';

// eslint-disable-next-line no-unused-vars
export const errorHandler = (err, _req, res, _next) => {
  if (isCelebrateError(err)) {
    const details = [...err.details.values()].map((e) => e.message).join('; ');
    return res.status(400).json({ message: details || 'Validation failed' });
  }

  if (err instanceof HttpError) {
    return res.status(err.status).json({ message: err.message });
  }

  // Malformed JSON body
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ message: 'Invalid JSON body' });
  }

  console.error(err);
  res.status(500).json({ message: 'Internal server error' });
};
