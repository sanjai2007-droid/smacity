const jwt = require('jsonwebtoken');

const authMiddleware = (req, res, next) => {
  const token = req.header('Authorization');
  if (!token) return res.status(401).json({ message: 'No token, authorization denied' });

  try {
    // In a real app we'd verify: const decoded = jwt.verify(token, process.env.JWT_SECRET);
    // For now, accept any token indicating admin
    if (token === 'Bearer fake-jwt-token-admin') {
      req.user = { role: 'admin' };
      next();
    } else {
      res.status(401).json({ message: 'Token is not valid' });
    }
  } catch (err) {
    res.status(401).json({ message: 'Token is not valid' });
  }
};

module.exports = authMiddleware;
