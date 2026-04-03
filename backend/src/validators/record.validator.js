const validateRecord = (req, res, next) => {
  const { amount, type, category, date } = req.body

  if (amount === undefined || amount === null) {
    return res.status(400).json({ error: 'Amount is required' })
  }

  if (typeof amount !== 'number' || amount < 0) {
    return res.status(400).json({ error: 'Amount must be a positive number' })
  }

  if (!type) {
    return res.status(400).json({ error: 'Type is required' })
  }

  if (!['income', 'expense'].includes(type)) {
    return res.status(400).json({ error: 'Type must be income or expense' })
  }

  if (!category || category.trim() === '') {
    return res.status(400).json({ error: 'Category is required' })
  }

  // if (!date) {
  //   return res.status(400).json({ error: 'Date is required' })
  // }

  // if (isNaN(new Date(date).getTime())) {
  //   return res.status(400).json({ error: 'Date must be a valid date' })
  // }

  next()
}

module.exports = { validateRecord }