import { useEffect, useState } from 'react'
import api from '../services/api'

export default function DeleteBin() {
  const [records, setRecords] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError]     = useState('')

  const fetchBin = async () => {
    try {
      const res = await api.get('/records/bin')
      setRecords(res.data.records)
    } catch (err) {
      setError('Failed to load bin')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { fetchBin() }, [])

  const handleRestore = async (id) => {
    try {
      await api.patch(`/records/${id}/restore`)
      fetchBin()
    } catch (err) {
      setError('Failed to restore record')
    }
  }

  const handlePermanentDelete = async (id) => {
    if (!window.confirm('Permanently delete this record? This cannot be undone.')) return
    try {
      await api.delete(`/records/${id}/permanent`)
      fetchBin()
    } catch (err) {
      setError('Failed to permanently delete record')
    }
  }

  if (loading) return <div style={styles.center}>Loading bin...</div>

  return (
    <div style={styles.page}>
      <h2 style={styles.heading}>🗑 Delete Bin</h2>
      <p style={styles.desc}>Records deleted by admin. You can restore or permanently delete them.</p>

      {error && <div style={styles.error}>{error}</div>}

      {records.length === 0 ? (
        <div style={styles.empty}>Bin is empty</div>
      ) : (
        <div style={styles.tableWrapper}>
          <table style={styles.table}>
            <thead>
              <tr style={styles.thead}>
                <th style={styles.th}>Deleted On</th>
                <th style={styles.th}>Category</th>
                <th style={styles.th}>Type</th>
                <th style={styles.th}>Amount</th>
                <th style={styles.th}>Notes</th>
                <th style={styles.th}>Created By</th>
                <th style={styles.th}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {records.map(r => (
                <tr key={r._id} style={styles.tr}>
                  <td style={styles.td}>
                    {r.deletedAt ? new Date(r.deletedAt).toLocaleString() : '—'}
                  </td>
                  <td style={styles.td}>{r.category}</td>
                  <td style={{ ...styles.td, color: r.type === 'income' ? '#22c55e' : '#ef4444', fontWeight: '500' }}>
                    {r.type}
                  </td>
                  <td style={styles.td}>₹{r.amount.toLocaleString()}</td>
                  <td style={styles.td}>{r.notes || '—'}</td>
                  <td style={styles.td}>{r.createdBy?.name || '—'}</td>
                  <td style={styles.td}>
                    <div style={{ display: 'flex', gap: '8px' }}>
                      <button onClick={() => handleRestore(r._id)} style={styles.restoreBtn}>
                        Restore
                      </button>
                      <button onClick={() => handlePermanentDelete(r._id)} style={styles.deleteBtn}>
                        Delete Forever
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}

const styles = {
  page:    { padding: '24px', maxWidth: '1100px', margin: '0 auto' },
  heading: { fontSize: '22px', color: '#1a1a2e', marginBottom: '4px' },
  desc:    { color: '#666', marginBottom: '20px', fontSize: '14px' },
  center:  { textAlign: 'center', padding: '60px', color: '#666' },
  empty:   { textAlign: 'center', padding: '60px', color: '#999', fontSize: '16px' },
  error:   { backgroundColor: '#fee2e2', color: '#dc2626', padding: '10px 14px', borderRadius: '6px', marginBottom: '16px', fontSize: '14px' },
  tableWrapper: { backgroundColor: '#fff', borderRadius: '10px', boxShadow: '0 2px 8px rgba(0,0,0,0.07)', overflow: 'hidden' },
  table:   { width: '100%', borderCollapse: 'collapse', fontSize: '14px' },
  thead:   { backgroundColor: '#fef2f2' },
  th:      { padding: '12px 16px', textAlign: 'left', fontWeight: '600', color: '#333' },
  tr:      { borderBottom: '1px solid #f0f0f0' },
  td:      { padding: '12px 16px' },
  restoreBtn: { padding: '4px 10px', backgroundColor: '#22c55e', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '12px' },
  deleteBtn:  { padding: '4px 10px', backgroundColor: '#ef4444', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '12px' }
}