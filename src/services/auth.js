import crypto from 'node:crypto';
import { Session } from '../models/session.js';
import { ACCESS_TOKEN_TTL, REFRESH_TOKEN_TTL } from '../constants/time.js';

const newToken = () => crypto.randomBytes(32).toString('base64url');

export const createSession = (userId) =>
  Session.create({
    userId,
    accessToken: newToken(),
    refreshToken: newToken(),
    accessTokenValidUntil: new Date(Date.now() + ACCESS_TOKEN_TTL),
    refreshTokenValidUntil: new Date(Date.now() + REFRESH_TOKEN_TTL),
  });

const cookieOptions = (maxAge) => ({
  httpOnly: true,
  secure: process.env.NODE_ENV === 'production',
  sameSite: 'lax',
  path: '/',
  maxAge,
});

export const setSessionCookies = (res, session) => {
  res.cookie('accessToken', session.accessToken, cookieOptions(ACCESS_TOKEN_TTL));
  res.cookie('refreshToken', session.refreshToken, cookieOptions(REFRESH_TOKEN_TTL));
  res.cookie('sessionId', session._id.toString(), cookieOptions(REFRESH_TOKEN_TTL));
};

export const clearSessionCookies = (res) => {
  for (const name of ['accessToken', 'refreshToken', 'sessionId']) {
    res.clearCookie(name, { path: '/' });
  }
};
