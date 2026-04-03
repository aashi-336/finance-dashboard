const validateRegister = (req, res, next) => {
  const { name, email, password, role } = req.body

  if (!name || name.trim() === '') {
    return res.status(400).json({ error: 'Name is required' })
  }

  if (!email || !email.includes('@')) {
    return res.status(400).json({ error: 'Valid email is required' })
  }

  if (!password || password.length < 6) {
    return res.status(400).json({ error: 'Password must be at least 6 characters' })
  }

  const allowedRoles = ['viewer', 'analyst', 'admin']
  if (role && !allowedRoles.includes(role)) {
    return res.status(400).json({ error: 'Role must be viewer, analyst, or admin' })
  }

  next()
}

const validateLogin = (req, res, next) => {
  const { email, password } = req.body

  if (!email || !email.includes('@')) {
    return res.status(400).json({ error: 'Valid email is required' })
  }

  if (!password) {
    return res.status(400).json({ error: 'Password is required' })
  }

  next()
}

module.exports = { validateRegister, validateLogin }