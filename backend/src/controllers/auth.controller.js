const authService = require('../services/auth.service')

const register = async (req, res) => {
  try {
    const user = await authService.register(req.body)
    res.status(201).json({ message: 'User registered successfully', user })
  } catch (error) {
    res.status(400).json({ error: 'Registration failed', message: error.message })
  }
}

const login = async (req, res) => {
  try {
    const result = await authService.login(req.body)
    res.status(200).json({ message: 'Login successful', ...result })
  } catch (error) {
    res.status(400).json({ error: 'Login failed', message: error.message })
  }
}

module.exports = { register, login }