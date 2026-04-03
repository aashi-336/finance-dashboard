const roleMiddleware = (...allowedRoles) => {
  return (req, res, next) => {
    // req.user is already set by authMiddleware
    if (!req.user) {
      return res.status(401).json({
        error: 'Unauthorized',
        message: 'Please log in first'
      })
    }

    // check if user role is in the allowed roles list
    if (!allowedRoles.includes(req.user.role)) {
      return res.status(403).json({
        error: 'Forbidden',
        message: `Access denied. Required role: ${allowedRoles.join(' or ')}`
      })
    }

    next()
  }
}

module.exports = roleMiddleware