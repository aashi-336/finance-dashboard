const Record = require('../models/Record')

const getSummary = async (filters = {}) => {
  const query = { isDeleted: false }

  if (filters.from || filters.to) {
    query.date = {}
    if (filters.from) query.date.$gte = new Date(filters.from)
    if (filters.to)   query.date.$lte = new Date(filters.to)
  }

  const records = await Record.find(query)

  const totalIncome = records
    .filter(r => r.type === 'income')
    .reduce((sum, r) => sum + r.amount, 0)

  const totalExpenses = records
    .filter(r => r.type === 'expense')
    .reduce((sum, r) => sum + r.amount, 0)

  const netBalance = totalIncome - totalExpenses
  const totalAmount = records.reduce((s, r) => s + r.amount, 0)

  const categoryMap = {}
  records.forEach(r => {
    if (!categoryMap[r.category]) categoryMap[r.category] = 0
    categoryMap[r.category] += r.amount
  })

  const byCategory = Object.entries(categoryMap)
    .map(([category, amount]) => ({
      category,
      amount,
      percent: totalAmount > 0 ? ((amount / totalAmount) * 100).toFixed(1) : 0
    }))
    .sort((a, b) => b.amount - a.amount)

  const monthlyMap = {}
  records.forEach(r => {
    const month = new Date(r.date).toLocaleString('default', {
      month: 'short',
      year: 'numeric'
    })
    if (!monthlyMap[month]) monthlyMap[month] = { income: 0, expenses: 0 }
    if (r.type === 'income') monthlyMap[month].income   += r.amount
    else                     monthlyMap[month].expenses += r.amount
  })

  const monthlyTrend = Object.entries(monthlyMap).map(([month, data]) => ({
    month,
    income:   data.income,
    expenses: data.expenses,
    net:      data.income - data.expenses
  }))

  const recentActivity = await Record.find(query)
    .sort({ createdAt: -1 })
    .limit(10)
    .populate('createdBy', 'name')

  const getDescription = () => {
    if (netBalance > 0) return `Surplus of ${netBalance.toLocaleString()}. Income is exceeding expenses.`
    if (netBalance < 0) return `Deficit of ${Math.abs(netBalance).toLocaleString()}. Expenses are exceeding income. Review recommended.`
    return 'Income and expenses are perfectly balanced this period.'
  }

  return {
    totals: {
      income:      totalIncome,
      expenses:    totalExpenses,
      netBalance,
      description: getDescription()
    },
    byCategory,
    monthlyTrend,
    recentActivity
  }
}

module.exports = { getSummary }