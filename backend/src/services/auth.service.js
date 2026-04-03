const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
const User = require('../models/User')

// register a new user
const register = async ({ name, email, password, role }) => {

  // check if user already exists
  const existingUser = await User.findOne({ email })
  if (existingUser) {
    throw new Error('User with this email already exists')
  }

  // hash the password before saving
  const salt = await bcrypt.genSalt(10)
  const hashedPassword = await bcrypt.hash(password, salt)

  // create the user in database
  const user = await User.create({
    name,
    email,
    password: hashedPassword,
    role: role || 'viewer'
  })

  // return user without password
  return {
    id: user._id,
    name: user.name,
    email: user.email,
    role: user.role,
    status: user.status
  }
}

// login an existing user
const login = async ({ email, password }) => {

  // find user by email
  const user = await User.findOne({ email })
  if (!user) {
    throw new Error('Invalid email or password')
  }

  // check if account is active
  if (user.status === 'inactive') {
    throw new Error('Your account has been deactivated')
  }

  // compare password with hashed password in database
  const isMatch = await bcrypt.compare(password, user.password)
  if (!isMatch) {
    throw new Error('Invalid email or password')
  }

  // generate JWT token
  const token = jwt.sign(
    { id: user._id, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: '7d' }
  )

  return {
    token,
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      status: user.status
    }
  }
}

module.exports = { register, login }