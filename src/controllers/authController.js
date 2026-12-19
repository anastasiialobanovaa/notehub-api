import bcrypt from 'bcrypt';
import createHttpError from 'http-errors';
import { User } from '../models/user.js';
import { Session } from '../models/session.js';
import {
  createSession,
  setSessionCookies,
  clearSessionCookies,
} from '../services/auth.js';

export const register = async (req, res) => {
  const { email, password } = req.body;

  const existing = await User.findOne({ email: email.toLowerCase() });
  if (existing) {
    throw createHttpError(409, 'Email already in use');
  }

  const user = await User.create({
    email,
    password: await bcrypt.hash(password, 10),
  });

  const session = await createSession(user._id);
  setSessionCookies(res, session);

  res.status(201).json(user);
};

export const login = async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email: email.toLowerCase() });
  const isValid = user && (await bcrypt.compare(password, user.password));
  if (!isValid) {
    throw createHttpError(401, 'Invalid email or password');
  }

  const session = await createSession(user._id);
  setSessionCookies(res, session);

  res.status(200).json(user);
};

export const logout = async (req, res) => {
  const { accessToken, refreshToken } = req.cookies;
  const tokens = [
    accessToken && { accessToken },
    refreshToken && { refreshToken },
  ].filter(Boolean);

  if (tokens.length > 0) {
    await Session.deleteMany({ $or: tokens });
  }

  clearSessionCookies(res);
  res.status(204).send();
};

// Issues a fresh pair of tokens when the refresh token is still valid.
export const refreshSession = async (req, res) => {
  const { refreshToken } = req.cookies;
  if (!refreshToken) {
    throw createHttpError(401, 'Missing refresh token');
  }

  const session = await Session.findOne({ refreshToken });
  if (!session || session.refreshTokenValidUntil < new Date()) {
    if (session) await session.deleteOne();
    clearSessionCookies(res);
    throw createHttpError(401, 'Session expired');
  }

  await session.deleteOne();
  const newSession = await createSession(session.userId);
  setSessionCookies(res, newSession);

  res.status(200).json({ success: true });
};
