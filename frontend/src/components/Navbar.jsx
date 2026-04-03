import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Navbar() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <nav style={styles.nav}>
      <div style={styles.brand}>Finance Dashboard</div>
      <div style={styles.links}>
        <Link to="/dashboard" style={styles.link}>Dashboard</Link>
        {['admin', 'analyst'].includes(user?.role) && (
          <Link to="/records" style={styles.link}>Records</Link>
        )}
        {user?.role === 'admin' && (
          <Link to="/users" style={styles.link}>Users</Link>
        )}
        {user?.role === 'admin' && (
          <Link to="/bin" style={{ ...styles.link, color: '#f87171' }}>🗑 Bin</Link>
        )}
      </div>
      <div style={styles.right}>
        <span style={styles.userInfo}>{user?.name} ({user?.role})</span>
        <button onClick={handleLogout} style={styles.logoutBtn}>Logout</button>
      </div>
    </nav>
  )
}

const styles = {
  nav: {
    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
    padding: '12px 24px', backgroundColor: '#1a1a2e', color: '#fff'
  },
  brand:    { fontSize: '18px', fontWeight: 'bold', color: '#e94560' },
  links:    { display: 'flex', gap: '20px' },
  link:     { color: '#fff', textDecoration: 'none', fontSize: '14px' },
  right:    { display: 'flex', alignItems: 'center', gap: '12px' },
  userInfo: { fontSize: '13px', color: '#aaa' },
  logoutBtn: {
    padding: '6px 14px', backgroundColor: '#e94560', color: '#fff',
    border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '13px'
  }
}