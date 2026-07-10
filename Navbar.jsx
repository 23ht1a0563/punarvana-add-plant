import { Link, useNavigate } from 'react-router-dom'

const Navbar = () => {
  const navigate = useNavigate()
  const isLoggedIn = localStorage.getItem('user') // Login unte true

  const handleLogout = () => {
    localStorage.removeItem('user')
    navigate('/')
  }

  return (
    <nav style={{
      display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      padding: '15px 40px', background: '#2e7d32', color: 'white',
      boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
    }}>
      <Link to="/" style={{fontSize: '24px', fontWeight: 'bold', color: 'white', textDecoration: 'none'}}>
        🌱 Punarvana
      </Link>
      
      <div style={{display: 'flex', gap: '20px'}}>
        <Link to="/" style={{color: 'white', textDecoration: 'none'}}>Home</Link>
        <Link to="/plants" style={{color: 'white', textDecoration: 'none', fontWeight: 'bold'}}>Plants</Link> {/* ee line kothadhi */}
        <Link to="/add-plant" style={{color: 'white', textDecoration: 'none'}}>Add Plant</Link>
        
        {isLoggedIn ? (
          <button onClick={handleLogout} style={{background: 'white', color: '#2e7d32', border: 'none', padding: '8px 15px', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold'}}>
            Logout
          </button>
        ) : (
          <>
            <Link to="/login" style={{color: 'white', textDecoration: 'none'}}>Login</Link>
            <Link to="/register" style={{color: 'white', textDecoration: 'none'}}>Register</Link>
          </>
        )}
      </div>
    </nav>
  )
}

export default Navbar