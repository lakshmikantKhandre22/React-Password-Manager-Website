import bcrypt from 'bcrypt';
import passport from 'passport';
import User from '../models/User.js';

const SALT_ROUNDS = 12;

// @desc    Register a new user
// @route   POST /api/auth/register
export const register = async (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({ message: 'Username and password are required.' });
    }

    if (username.trim().length < 3) {
      return res.status(400).json({ message: 'Username must be at least 3 characters.' });
    }

    if (password.length < 6) {
      return res.status(400).json({ message: 'Password must be at least 6 characters.' });
    }

    const existingUser = await User.findOne({ username: username.trim() });
    if (existingUser) {
      return res.status(409).json({ message: 'Username already taken. Please choose another.' });
    }

    const passwordHash = await bcrypt.hash(password, SALT_ROUNDS);
    const user = await User.create({ username: username.trim(), passwordHash });

    // Log them in automatically after registration
    req.login(user, (err) => {
      if (err) {
        return res.status(500).json({ message: 'Registration succeeded but login failed.' });
      }
      res.status(201).json({
        message: 'Account created successfully.',
        user: { id: user._id, username: user.username },
      });
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error during registration.', error: error.message });
  }
};

// @desc    Login existing user
// @route   POST /api/auth/login
export const login = (req, res, next) => {
  passport.authenticate('local', (err, user, info) => {
    if (err) return next(err);
    if (!user) {
      return res.status(401).json({ message: info?.message || 'Invalid credentials.' });
    }
    req.login(user, (err) => {
      if (err) return next(err);
      res.status(200).json({
        message: 'Logged in successfully.',
        user: { id: user._id, username: user.username },
      });
    });
  })(req, res, next);
};

// @desc    Logout current user
// @route   POST /api/auth/logout
export const logout = (req, res, next) => {
  req.logout((err) => {
    if (err) return next(err);
    req.session.destroy((err) => {
      if (err) return next(err);
      res.clearCookie('connect.sid');
      res.status(200).json({ message: 'Logged out successfully.' });
    });
  });
};

// @desc    Get current authenticated user (session check)
// @route   GET /api/auth/me
export const getMe = (req, res) => {
  if (req.isAuthenticated()) {
    return res.status(200).json({
      user: { id: req.user._id, username: req.user.username },
    });
  }
  res.status(401).json({ message: 'Not authenticated.' });
};
