import { useEffect, useState } from 'react'
import {
  PieChart, Pie, Cell, Tooltip, Legend,
  BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer
} from 'recharts'
import api from '../services/api'

const COLORS = ['#3b82f6', '#22c55e', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899', '#14b8a6', '#f97316']

export default function Dashboard() {
  const [summary, setSummary] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError]     = useState('')

  useEffect(() => {
    const fetchSummary = async () => {
      try {
        const res = await api.get('/dashboard/summary')
        setSummary(res.data)
      } catch (err) {
        setError('Failed to load dashboard data')
      } finally {
        setLoading(false)
      }
    }
    fetchSummary()
  }, [])

  if (loading) return <div style={styles.center}>Loading dashboard...</div>
  if (error)   return <div style={styles.center}>{error}</div>

  const pieData = summary.byCategory.map(c => ({
    name: c.category,
    value: c.amount
  }))

  const barData = summary.monthlyTrend.map(m => ({
    month: m.month,
    Income: m.income,
    Expenses: m.expenses,
    Net: m.net
  }))

  return (
    <div style={styles.page}>
      <h2 style={styles.heading}>Dashboard Overview</h2>
      <p style={styles.desc}>{summary.totals.description}</p>

      <div style={styles.cards}>
        <SummaryCard label="Total Income"   value={summary.totals.income}     color="#22c55e" />
        <SummaryCard label="Total Expenses" value={summary.totals.expenses}   color="#ef4444" />
        <SummaryCard label="Net Balance"    value={summary.totals.netBalance} color="#3b82f6" />
      </div>

      <div style={styles.row}>
        <div style={styles.box}>
          <h3 style={styles.boxTitle}>Category Breakdown</h3>
          {summary.byCategory.map((c, i) => (
            <div key={i} style={styles.categoryRow}>
              <span>{c.category}</span>
              <span style={styles.categoryRight}>
                ₹{c.amount.toLocaleString()} ({c.percent}%)
              </span>
            </div>
          ))}
        </div>

        <div style={styles.box}>
          <h3 style={styles.boxTitle}>Monthly Trend</h3>
          {summary.monthlyTrend.map((m, i) => (
            <div key={i} style={styles.categoryRow}>
              <span>{m.month}</span>
              <span style={{ color: m.net >= 0 ? '#22c55e' : '#ef4444' }}>
                Net: ₹{m.net.toLocaleString()}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div style={styles.row}>
        <div style={styles.box}>
          <h3 style={styles.boxTitle}>Spending by Category</h3>
          <ResponsiveContainer width="100%" height={280}>
            <PieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                outerRadius={100}
                dataKey="value"
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                labelLine={false}
              >
                {pieData.map((_, index) => (
                  <Cell key={index} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip formatter={(value) => `₹${value.toLocaleString()}`} />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div style={styles.box}>
          <h3 style={styles.boxTitle}>Income vs Expenses by Month</h3>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={barData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="month" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} tickFormatter={v => `₹${(v/1000).toFixed(0)}k`} />
              <Tooltip formatter={(value) => `₹${value.toLocaleString()}`} />
              <Legend />
              <Bar dataKey="Income"   fill="#22c55e" radius={[4,4,0,0]} />
              <Bar dataKey="Expenses" fill="#ef4444" radius={[4,4,0,0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div style={styles.box}>
        <h3 style={styles.boxTitle}>Recent Activity</h3>
        <table style={styles.table}>
          <thead>
            <tr style={styles.thead}>
              <th style={styles.th}>Date</th>
              <th style={styles.th}>Category</th>
              <th style={styles.th}>Type</th>
              <th style={styles.th}>Amount</th>
              <th style={styles.th}>Notes</th>
            </tr>
          </thead>
          <tbody>
            {summary.recentActivity.map((r, i) => (
              <tr key={i} style={styles.tr}>
                <td style={styles.td}>{new Date(r.createdAt).toLocaleDateString()}</td>
                <td style={styles.td}>{r.category}</td>
                <td style={{ ...styles.td, color: r.type === 'income' ? '#22c55e' : '#ef4444', fontWeight: '500' }}>
                  {r.type}
                </td>
                <td style={styles.td}>₹{r.amount.toLocaleString()}</td>
                <td style={styles.td}>{r.notes || '—'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

const SummaryCard = ({ label, value, color }) => (
  <div style={{ ...styles.card, borderTop: `4px solid ${color}` }}>
    <div style={styles.cardLabel}>{label}</div>
    <div style={{ ...styles.cardValue, color }}>₹{value.toLocaleString()}</div>
  </div>
)

const styles = {
  page:    { padding: '24px', maxWidth: '1100px', margin: '0 auto' },
  heading: { fontSize: '22px', color: '#1a1a2e', marginBottom: '4px' },
  desc:    { color: '#666', marginBottom: '24px', fontSize: '14px' },
  center:  { textAlign: 'center', padding: '60px', color: '#666' },
  cards:   { display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px', marginBottom: '24px' },
  card:    { backgroundColor: '#fff', padding: '20px', borderRadius: '10px', boxShadow: '0 2px 8px rgba(0,0,0,0.07)' },
  cardLabel: { fontSize: '13px', color: '#888', marginBottom: '8px' },
  cardValue: { fontSize: '26px', fontWeight: 'bold' },
  row:     { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '16px' },
  box:     { backgroundColor: '#fff', padding: '20px', borderRadius: '10px', boxShadow: '0 2px 8px rgba(0,0,0,0.07)', marginBottom: '16px' },
  boxTitle:{ fontSize: '16px', fontWeight: '600', marginBottom: '16px', color: '#1a1a2e' },
  categoryRow: { display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid #f0f0f0', fontSize: '14px' },
  categoryRight: { fontWeight: '500' },
  table:   { width: '100%', borderCollapse: 'collapse', fontSize: '14px' },
  thead:   { backgroundColor: '#f8f9fa' },
  th:      { padding: '10px 12px', textAlign: 'left', fontWeight: '600', color: '#333' },
  tr:      { borderBottom: '1px solid #f0f0f0' },
  td:      { padding: '10px 12px' }
}