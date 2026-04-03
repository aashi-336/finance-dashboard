import { useEffect, useState } from 'react'
import api from '../services/api'

export default function Users() {
  const [users, setUsers]       = useState([])
  const [loading, setLoading]   = useState(true)
  const [error, setError]       = useState('')
  const [showForm, setShowForm] = useState(false)
  const [form, setForm]         = useState({ name: '', email: '', password: '', role: 'viewer' })

  const fetchUsers = async () => {
    try {
      const res = await api.get('/users')
      setUsers(res.data.users)
    } catch (err) {
      setError('Failed to load users')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { fetchUsers() }, [])

  const handleCreate = async (e) => {
    e.preventDefault()
    try {
      await api.post('/auth/register', form)
      setShowForm(false)
      setForm({ name: '', email: '', password: '', role: 'viewer' })
      fetchUsers()
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create user')
    }
  }

  const handleRoleChange = async (id, role) => {
    try {
      await api.patch(`/users/${id}/role`, { role })
      fetchUsers()
    } catch (err) {
      setError('Failed to update role')
    }
  }

  const handleStatusToggle = async (id, currentStatus) => {
    const newStatus = currentStatus === 'active' ? 'inactive' : 'active'
    try {
      await api.patch(`/users/${id}/status`, { status: newStatus })
      fetchUsers()
    } catch (err) {
      setError('Failed to update status')
    }
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this user?')) return
    try {
      await api.delete(`/users/${id}`)
      fetchUsers()
    } catch (err) {
      setError('Failed to delete user')
    }
  }

  if (loading) return <div style={styles.center}>Loading users...</div>

  return (
    <div style={styles.page}>
      <div style={styles.header}>
        <h2 style={styles.heading}>User Management</h2>
        <button onClick={() => setShowForm(!showForm)} style={styles.btn}>
          {showForm ? 'Cancel' : '+ Add User'}
        </button>
      </div>

      {error && <div style={styles.error}>{error}</div>}

      {showForm && (
        <form onSubmit={handleCreate} style={styles.form}>
          <h3 style={{ margin: '0 0 16px' }}>Create New User</h3>
          <div style={styles.formGrid}>
            <input
              type="text"
              placeholder="Full Name"
              value={form.name}
              onChange={e => setForm({ ...form, name: e.target.value })}
              style={styles.input}
              required
            />
            <input
              type="email"
              placeholder="Email"
              value={form.email}
              onChange={e => setForm({ ...form, email: e.target.value })}
              style={styles.input}
              required
            />
            <input
              type="password"
              placeholder="Password"
              value={form.password}
              onChange={e => setForm({ ...form, password: e.target.value })}
              style={styles.input}
              required
            />
            <select
              value={form.role}
              onChange={e => setForm({ ...form, role: e.target.value })}
              style={styles.input}
            >
              <option value="viewer">Viewer</option>
              <option value="analyst">Analyst</option>
              <option value="admin">Admin</option>
            </select>
          </div>
          <button type="submit" style={{ ...styles.btn, marginTop: '12px' }}>Create User</button>
        </form>
      )}

      <div style={styles.tableWrapper}>
        <table style={styles.table}>
          <thead>
            <tr style={styles.thead}>
              <th style={styles.th}>Name</th>
              <th style={styles.th}>Email</th>
              <th style={styles.th}>Role</th>
              <th style={styles.th}>Status</th>
              <th style={styles.th}>Joined</th>
              <th style={styles.th}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map(u => (
              <tr key={u._id} style={styles.tr}>
                <td style={styles.td}>{u.name}</td>
                <td style={styles.td}>{u.email}</td>
                <td style={styles.td}>
                  <select
                    value={u.role}
                    onChange={e => handleRoleChange(u._id, e.target.value)}
                    style={styles.select}
                  >
                    <option value="viewer">Viewer</option>
                    <option value="analyst">Analyst</option>
                    <option value="admin">Admin</option>
                  </select>
                </td>
                <td style={styles.td}>
                  <span style={{
                    ...styles.badge,
                    backgroundColor: u.status === 'active' ? '#dcfce7' : '#fee2e2',
                    color: u.status === 'active' ? '#16a34a' : '#dc2626'
                  }}>
                    {u.status}
                  </span>
                </td>
                <td style={styles.td}>{new Date(u.createdAt).toLocaleDateString()}</td>
                <td style={styles.td}>
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <button
                      onClick={() => handleStatusToggle(u._id, u.status)}
                      style={styles.toggleBtn}
                    >
                      {u.status === 'active' ? 'Deactivate' : 'Activate'}
                    </button>
                    <button onClick={() => handleDelete(u._id)} style={styles.deleteBtn}>
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

const styles = {
  page:    { padding: '24px', maxWidth: '1100px', margin: '0 auto' },
  header:  { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' },
  heading: { fontSize: '22px', color: '#1a1a2e', margin: 0 },
  btn:     { padding: '10px 18px', backgroundColor: '#e94560', color: '#fff', border: 'none', borderRadius: '6px', cursor: 'pointer', fontSize: '14px' },
  form:    { backgroundColor: '#fff', padding: '20px', borderRadius: '10px', boxShadow: '0 2px 8px rgba(0,0,0,0.07)', marginBottom: '16px' },
  formGrid:{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr', gap: '12px' },
  input:   { padding: '10px 12px', border: '1px solid #ddd', borderRadius: '6px', fontSize: '14px' },
  center:  { textAlign: 'center', padding: '60px', color: '#666' },
  error:   { backgroundColor: '#fee2e2', color: '#dc2626', padding: '10px 14px', borderRadius: '6px', marginBottom: '16px', fontSize: '14px' },
  tableWrapper: { backgroundColor: '#fff', borderRadius: '10px', boxShadow: '0 2px 8px rgba(0,0,0,0.07)', overflow: 'hidden' },
  table:   { width: '100%', borderCollapse: 'collapse', fontSize: '14px' },
  thead:   { backgroundColor: '#f8f9fa' },
  th:      { padding: '12px 16px', textAlign: 'left', fontWeight: '600', color: '#333' },
  tr:      { borderBottom: '1px solid #f0f0f0' },
  td:      { padding: '12px 16px' },
  select:  { padding: '4px 8px', borderRadius: '4px', border: '1px solid #ddd', fontSize: '13px' },
  badge:   { padding: '3px 10px', borderRadius: '20px', fontSize: '12px', fontWeight: '500' },
  toggleBtn: { padding: '4px 10px', backgroundColor: '#3b82f6', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '12px' },
  deleteBtn: { padding: '4px 10px', backgroundColor: '#ef4444', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '12px' }
}