// Authentication Middleware
const authMiddleware = (req, res, next) => {
  const token = req.headers.authorization;

  if (!token) {
    return res.status(401).json({ error: 'No token provided' });
  }

  try {
    // Simple token validation (in production, use JWT)
    if (token === 'Bearer valid-token') {
      req.user = { id: 1, name: 'Test User' };
      next();
    } else {
      return res.status(403).json({ error: 'Invalid token' });
    }
  } catch (error) {
    return res.status(500).json({ error: 'Authentication failed' });
  }
};

module.exports = authMiddleware;