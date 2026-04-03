import { useEffect, useState } from 'react'
import { useAuth } from '../context/AuthContext'
import api from '../services/api'

export default function Records() {
  const { user } = useAuth()
  const [records, setRecords]   = useState([])
  const [total, setTotal]       = useState(0)
  const [page, setPage]         = useState(1)
  const [loading, setLoading]   = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [filters, setFilters]   = useState({ type: '', category: '', search: '' })
  const [form, setForm]         = useState({ amount: '', type: 'income', category: '', notes: '' })
  const [error, setError]       = useState('')

  const limit = 10

  const fetchRecords = async () => {
    setLoading(true)
    try {
      const params = { page, limit, ...filters }
      const res = await api.get('/records', { params })
      setRecords(res.data.records)
      setTotal(res.data.total)
    } catch (err) {
      setError('Failed to load records')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { fetchRecords() }, [page, filters])

  const handleCreate = async (e) => {
    e.preventDefault()
    try {
      await api.post('/records', { ...form, amount: Number(form.amount) })
      setShowForm(false)
      setForm({ amount: '', type: 'income', category: '', notes: '' })
      fetchRecords()
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to create record')
    }
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this record?')) return
    try {
      await api.delete(`/records/${id}`)
      fetchRecords()
    } catch (err) {
      setError('Failed to delete record')
    }
  }

  const totalPages = Math.ceil(total / limit)

  return (
    <div style={styles.page}>
      <div style={styles.header}>
        <h2 style={styles.heading}>Financial Records</h2>
        {user?.role === 'admin' && (
          <button onClick={() => setShowForm(!showForm)} style={styles.btn}>
            {showForm ? 'Cancel' : '+ Add Record'}
          </button>
        )}
      </div>

      {error && <div style={styles.error}>{error}</div>}

      {showForm && (
        <form onSubmit={handleCreate} style={styles.form}>
          <h3 style={{ margin: '0 0 16px' }}>New Record</h3>
          <div style={{ ...styles.formGrid, gridTemplateColumns: '1fr 1fr 1fr' }}>
            <input
              type="number"
              placeholder="Amount"
              value={form.amount}
              onChange={e => setForm({ ...form, amount: e.target.value })}
              style={styles.input}
              required
            />
            <select
              value={form.type}
              onChange={e => setForm({ ...form, type: e.target.value })}
              style={styles.input}
            >
              <option value="income">Income</option>
              <option value="expense">Expense</option>
            </select>
            <select
              value={form.category}
              onChange={e => setForm({ ...form, category: e.target.value })}
              style={styles.input}
              required
            >
              <option value="">Select Category</option>
              <optgroup label="── Income ──">
                <option>Sales Revenue</option>
                <option>Service Income</option>
                <option>Consulting Fees</option>
                <option>Investment Returns</option>
                <option>Rental Income</option>
                <option>Commission</option>
                <option>Royalties</option>
                <option>Grant</option>
                <option>Loan Received</option>
              </optgroup>
              <optgroup label="── Expense ──">
                <option>Salaries</option>
                <option>Rent</option>
                <option>Utilities</option>
                <option>Marketing</option>
                <option>Advertising</option>
                <option>Travel</option>
                <option>Office Supplies</option>
                <option>Software & Subscriptions</option>
                <option>Hardware & Equipment</option>
                <option>Maintenance & Repairs</option>
                <option>Insurance</option>
                <option>Legal & Professional Fees</option>
                <option>Taxes</option>
                <option>Training & Development</option>
                <option>Logistics & Shipping</option>
                <option>Raw Materials</option>
                <option>Miscellaneous</option>
              </optgroup>
            </select>
          </div>
          <input
            type="text"
            placeholder="Notes (optional)"
            value={form.notes}
            onChange={e => setForm({ ...form, notes: e.target.value })}
            style={{ ...styles.input, width: '100%', marginTop: '8px', boxSizing: 'border-box' }}
          />
          <button type="submit" style={{ ...styles.btn, marginTop: '12px' }}>Create Record</button>
        </form>
      )}

      <div style={styles.filters}>
        <select
          value={filters.type}
          onChange={e => setFilters({ ...filters, type: e.target.value })}
          style={styles.filterInput}
        >
          <option value="">All Types</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>
        <select
          value={filters.category}
          onChange={e => setFilters({ ...filters, category: e.target.value })}
          style={styles.filterInput}
        >
          <option value="">All Categories</option>
          <optgroup label="── Income ──">
            <option>Sales Revenue</option>
            <option>Service Income</option>
            <option>Consulting Fees</option>
            <option>Investment Returns</option>
            <option>Rental Income</option>
            <option>Commission</option>
            <option>Royalties</option>
            <option>Grant</option>
            <option>Loan Received</option>
          </optgroup>
          <optgroup label="── Expense ──">
            <option>Salaries</option>
            <option>Rent</option>
            <option>Utilities</option>
            <option>Marketing</option>
            <option>Advertising</option>
            <option>Travel</option>
            <option>Office Supplies</option>
            <option>Software & Subscriptions</option>
            <option>Hardware & Equipment</option>
            <option>Maintenance & Repairs</option>
            <option>Insurance</option>
            <option>Legal & Professional Fees</option>
            <option>Taxes</option>
            <option>Training & Development</option>
            <option>Logistics & Shipping</option>
            <option>Raw Materials</option>
            <option>Miscellaneous</option>
          </optgroup>
        </select>
        <input
          type="text"
          placeholder="Search notes..."
          value={filters.search}
          onChange={e => setFilters({ ...filters, search: e.target.value })}
          style={styles.filterInput}
        />
        <button onClick={() => setFilters({ type: '', category: '', search: '' })} style={styles.clearBtn}>
          Clear
        </button>
      </div>

      {loading ? (
        <div style={styles.center}>Loading records...</div>
      ) : (
        <>
          <div style={styles.tableWrapper}>
            <table style={styles.table}>
              <thead>
                <tr style={styles.thead}>
                  <th>Date</th>
                  <th>Category</th>
                  <th>Type</th>
                  <th>Amount</th>
                  <th>Notes</th>
                  <th>Created By</th>
                  {user?.role === 'admin' && <th>Actions</th>}
                </tr>
              </thead>
              <tbody>
                {records.map(r => (
                  <tr key={r._id} style={styles.tr}>
                    <td>{new Date(r.createdAt).toLocaleDateString()}</td>
                    <td>{r.category}</td>
                    <td style={{ color: r.type === 'income' ? '#22c55e' : '#ef4444', fontWeight: '500' }}>
                      {r.type}
                    </td>
                    <td>₹{r.amount.toLocaleString()}</td>
                    <td>{r.notes || '—'}</td>
                    <td>{r.createdBy?.name || '—'}</td>
                    {user?.role === 'admin' && (
                      <td>
                        <button onClick={() => handleDelete(r._id)} style={styles.deleteBtn}>
                          Delete
                        </button>
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div style={styles.pagination}>
            <button onClick={() => setPage(p => p - 1)} disabled={page === 1} style={styles.pageBtn}>
              Previous
            </button>
            <span style={{ fontSize: '14px', color: '#666' }}>
              Page {page} of {totalPages} — {total} total records
            </span>
            <button onClick={() => setPage(p => p + 1)} disabled={page === totalPages} style={styles.pageBtn}>
              Next
            </button>
          </div>
        </>
      )}
    </div>
  )
}

const styles = {
  page:    { padding: '24px', maxWidth: '1100px', margin: '0 auto' },
  header:  { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' },
  heading: { fontSize: '22px', color: '#1a1a2e', margin: 0 },
  btn:     { padding: '10px 18px', backgroundColor: '#e94560', color: '#fff', border: 'none', borderRadius: '6px', cursor: 'pointer', fontSize: '14px' },
  error:   { backgroundColor: '#fee2e2', color: '#dc2626', padding: '10px 14px', borderRadius: '6px', marginBottom: '16px', fontSize: '14px' },
  form:    { backgroundColor: '#fff', padding: '20px', borderRadius: '10px', boxShadow: '0 2px 8px rgba(0,0,0,0.07)', marginBottom: '16px' },
  formGrid:{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '12px' },
  input:   { padding: '10px 12px', border: '1px solid #ddd', borderRadius: '6px', fontSize: '14px' },
  filters: { display: 'flex', gap: '10px', marginBottom: '16px', flexWrap: 'wrap' },
  filterInput: { padding: '8px 12px', border: '1px solid #ddd', borderRadius: '6px', fontSize: '14px' },
  clearBtn:{ padding: '8px 14px', backgroundColor: '#f0f0f0', border: 'none', borderRadius: '6px', cursor: 'pointer', fontSize: '14px' },
  center:  { textAlign: 'center', padding: '40px', color: '#666' },
  tableWrapper: { backgroundColor: '#fff', borderRadius: '10px', boxShadow: '0 2px 8px rgba(0,0,0,0.07)', overflow: 'hidden' },
  table:   { width: '100%', borderCollapse: 'collapse', fontSize: '14px' },
  thead:   { backgroundColor: '#f8f9fa' },
  tr:      { borderBottom: '1px solid #f0f0f0' },
  deleteBtn: { padding: '4px 10px', backgroundColor: '#ef4444', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '12px' },
  pagination: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '16px' },
  pageBtn: { padding: '8px 16px', backgroundColor: '#1a1a2e', color: '#fff', border: 'none', borderRadius: '6px', cursor: 'pointer', fontSize: '14px' }
}