const jwt = require('jsonwebtoken')
const User = require('../models/User')

const authMiddleware = async (req, res, next) => {
  try {
    // check if token exists in request header
    const authHeader = req.headers.authorization

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({
        error: 'Unauthorized',
        message: 'No token provided'
      })
    }

    // extract token from "Bearer <token>"
    const token = authHeader.split(' ')[1]

    // verify the token using our JWT secret
    const decoded = jwt.verify(token, process.env.JWT_SECRET)

    // find the user in database using id from token
    const user = await User.findById(decoded.id).select('-password')

    if (!user) {
      return res.status(401).json({
        error: 'Unauthorized',
        message: 'User no longer exists'
      })
    }

    // check if user is active
    if (user.status === 'inactive') {
      return res.status(403).json({
        error: 'Forbidden',
        message: 'Your account has been deactivated'
      })
    }

    // attach user to request object so next files can use it
    req.user = user

    next()

  } catch (error) {
    return res.status(401).json({
      error: 'Unauthorized',
      message: 'Invalid or expired token'
    })
  }
}

module.exports = authMiddleware