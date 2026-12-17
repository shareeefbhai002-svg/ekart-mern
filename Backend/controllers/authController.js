
import bcrypt from 'bcryptjs';
import crypto from 'crypto';
import { body, validationResult } from 'express-validator';
import User from '../models/User.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { signToken, setTokenCookie } from '../utils/token.js';

const safe = u => ({
  id: u._id,
  name: u.name,
  email: u.email,
  role: u.role
});

export const register = [
  body('name').trim().notEmpty().isLength({ max: 80 }),
  body('email').isEmail().normalizeEmail(),
  body('password').isLength({ min: 8 }),
  asyncHandler(async (req, res) => {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
      return res.status(400).json({
        message: 'Invalid registration details',
        errors: errors.array()
      });
    }

    const { name, email, password } = req.body;

    if (await User.exists({ email })) {
      return res.status(409).json({
        message: 'Email already registered'
      });
    }

    const user = await User.create({
      name,
      email,
      password: await bcrypt.hash(password, 12)
    });

    setTokenCookie(res, signToken(user));
    res.status(201).json({ user: safe(user) });
  })
];

export const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({
      message: 'Email and password are required'
    });
  }

  const user = await User.findOne({
    email: email.toLowerCase()
  }).select('+password');

  if (!user || !await bcrypt.compare(password, user.password)) {
    return res.status(401).json({
      message: 'Invalid email or password'
    });
  }

  if (!user.isActive) {
    return res.status(403).json({
      message: 'Account disabled'
    });
  }

  setTokenCookie(res, signToken(user));
  res.json({ user: safe(user) });
});

export const logout = (req, res) => {
  res.clearCookie('ekart_token', {
    httpOnly: true,
    secure: true,
    sameSite: 'none'
  });

  res.json({ message: 'Logged out' });
};

export const me = asyncHandler(async (req, res) => {
  res.json({ user: safe(req.user) });
});

export const forgot = asyncHandler(async (req, res) => {
  const user = await User.findOne({
    email: req.body.email?.toLowerCase()
  });

  if (!user) {
    return res.json({
      message: 'If the account exists, reset instructions have been created'
    });
  }

  const token = crypto.randomBytes(24).toString('hex');

  user.resetToken = crypto
    .createHash('sha256')
    .update(token)
    .digest('hex');

  user.resetExpires = Date.now() + 15 * 60 * 1000;

  await user.save();

  res.json({
    message: 'Reset token created. Development only.',
    ...(process.env.NODE_ENV !== 'production' ? { resetToken: token } : {})
  });
});

export const reset = asyncHandler(async (req, res) => {
  const hash = crypto
    .createHash('sha256')
    .update(req.body.token || '')
    .digest('hex');

  const user = await User.findOne({
    resetToken: hash,
    resetExpires: { $gt: Date.now() }
  }).select('+password');

  if (!user) {
    return res.status(400).json({
      message: 'Reset token invalid or expired'
    });
  }

  if ((req.body.password || '').length < 8) {
    return res.status(400).json({
      message: 'Password must be at least 8 characters'
    });
  }

  user.password = await bcrypt.hash(req.body.password, 12);
  user.resetToken = undefined;
  user.resetExpires = undefined;

  await user.save();

  res.json({ message: 'Password reset successful' });
});

export const changePassword = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user.id).select('+password');

  if (!await bcrypt.compare(req.body.currentPassword || '', user.password)) {
    return res.status(400).json({
      message: 'Current password is incorrect'
    });
  }

  if ((req.body.password || '').length < 8) {
    return res.status(400).json({
      message: 'New password must be at least 8 characters'
    });
  }

  user.password = await bcrypt.hash(req.body.password, 12);

  await user.save();

  res.json({ message: 'Password updated' });
});
