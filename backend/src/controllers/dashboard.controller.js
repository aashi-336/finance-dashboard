const dashboardService = require('../services/dashboard.service')

const getSummary = async (req, res) => {
  try {
    const summary = await dashboardService.getSummary(req.query)
    res.status(200).json(summary)
  } catch (error) {
    res.status(400).json({ error: error.message })
  }
}

module.exports = { getSummary }