import { Strategy as LocalStrategy } from 'passport-local';
import bcrypt from 'bcrypt';
import User from '../models/User.js';

const configurePassport = (passport) => {
  // Local strategy: authenticate by username + password
  passport.use(
    new LocalStrategy(async (username, password, done) => {
      try {
        const user = await User.findOne({ username: username.trim() });
        if (!user) {
          return done(null, false, { message: 'Incorrect username or password.' });
        }

        const isMatch = await bcrypt.compare(password, user.passwordHash);
        if (!isMatch) {
          return done(null, false, { message: 'Incorrect username or password.' });
        }

        return done(null, user);
      } catch (err) {
        return done(err);
      }
    })
  );

  // Store only the user ID in the session cookie
  passport.serializeUser((user, done) => {
    done(null, user._id);
  });

  // Re-fetch user from DB on each request using the session ID
  passport.deserializeUser(async (id, done) => {
    try {
      const user = await User.findById(id).select('-passwordHash');
      done(null, user);
    } catch (err) {
      done(err);
    }
  });
};

export default configurePassport;
