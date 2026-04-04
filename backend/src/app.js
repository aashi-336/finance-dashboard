// const express = require('express')
// const cors = require('cors')
// const app = express()

// app.use(cors())
// app.use(express.json())

// app.use((req, res, next) => {
//   console.log(`${req.method} ${req.url}`)
//   next()
// })

// const authRoutes      = require('./routes/auth.routes')
// const userRoutes      = require('./routes/user.routes')
// const recordRoutes    = require('./routes/record.routes')
// const dashboardRoutes = require('./routes/dashboard.routes')

// app.use('/api/auth',      authRoutes)
// app.use('/api/users',     userRoutes)
// app.use('/api/records',   recordRoutes)
// app.use('/api/dashboard', dashboardRoutes)

// app.use((req, res) => {
//   res.status(404).json({ error: 'Route not found' })
// })

// module.exports = app
const express = require('express')
const cors = require('cors')
const rateLimit = require('express-rate-limit')
const app = express()

app.use(cors({
  origin: [
    'http://localhost:5173',
    'http://localhost:5174',
    'https://financedashboard-delta.vercel.app'
  ]
}))
app.use(express.json())

app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`)
  next()
})

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  message: { error: 'Too many requests, please try again after 15 minutes' }
})
app.use('/api/', limiter)

const authRoutes      = require('./routes/auth.routes')
const userRoutes      = require('./routes/user.routes')
const recordRoutes    = require('./routes/record.routes')
const dashboardRoutes = require('./routes/dashboard.routes')

app.use('/api/auth',      authRoutes)
app.use('/api/users',     userRoutes)
app.use('/api/records',   recordRoutes)
app.use('/api/dashboard', dashboardRoutes)

app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' })
})

module.exports = app