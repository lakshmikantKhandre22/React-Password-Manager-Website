import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import session from 'express-session';
import passport from 'passport';
import MongoStore from 'connect-mongo';

import connectDB from './config/db.js';
import configurePassport from './config/passport.js';
import { requireAuth } from './middleware/auth.js';

import { register, login, logout, getMe } from './controllers/authController.js';
import {
  getPasswords,
  createPassword,
  updatePassword,
  deletePassword,
} from './controllers/passwordController.js';

// Load environment variables
dotenv.config();

// Connect to MongoDB
connectDB();

const app = express();

// ─── Middlewares ────────────────────────────────────────────────────────────

app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true, // Allow session cookies from the React dev server
}));
app.use(express.json());

// Session store backed by MongoDB (persists across server restarts)
app.use(
  session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    store: MongoStore.create({ mongoUrl: process.env.MONGO_URI }),
    cookie: {
      maxAge: 1000 * 60 * 60 * 24 * 7, // 7 days
      httpOnly: true,
      sameSite: 'lax',
    },
  })
);

// Passport initialization
configurePassport(passport);
app.use(passport.initialize());
app.use(passport.session());

// ─── Auth Routes (public) ───────────────────────────────────────────────────

app.post('/api/auth/register', register);
app.post('/api/auth/login', login);
app.post('/api/auth/logout', logout);
app.get('/api/auth/me', getMe);

// ─── Password Routes (protected) ───────────────────────────────────────────

app.get('/api/passwords', requireAuth, getPasswords);
app.post('/api/passwords', requireAuth, createPassword);
app.put('/api/passwords/:id', requireAuth, updatePassword);
app.delete('/api/passwords/:id', requireAuth, deletePassword);

// ─── Health Check ──────────────────────────────────────────────────────────

app.get('/', (req, res) => {
  res.status(200).json({ status: 'ok', message: 'GuardPass Secure API is running' });
});

// ─── Global Error Handler ──────────────────────────────────────────────────

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: 'Internal Server Error', error: err.message });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
