/**
 * Middleware to protect routes that require an authenticated user.
 * If not authenticated, returns 401 Unauthorized.
 */
export const requireAuth = (req, res, next) => {
  if (req.isAuthenticated()) {
    return next();
  }
  res.status(401).json({ message: 'Unauthorized. Please log in to access this resource.' });
};
