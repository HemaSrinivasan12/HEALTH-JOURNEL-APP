import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
// import logo from '../assets/health-logo.png';

// Add Google Fonts import for Montserrat (modern, bold sans-serif)
const fontLink = document.createElement('link');
fontLink.href = 'https://fonts.googleapis.com/css2?family=Montserrat:wght@800&display=swap';
fontLink.rel = 'stylesheet';
document.head.appendChild(fontLink);

const Navbar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const isAuth = location.pathname !== '/login' && location.pathname !== '/signup';

  const handleLogout = () => {
    // TODO: Add real logout logic if needed
    navigate('/login');
  };

  if (!isAuth) return null;

  return (
    <>
      {/* Health Journal Logo at the very top */}
      <div style={{
        width: '100%',
        textAlign: 'center',
        marginTop: '1.2rem',
        marginBottom: '0.2rem',
      }}>
        <span style={{
          fontFamily: 'Montserrat, Poppins, Arial, sans-serif',
          fontWeight: 800,
          fontSize: '2.1rem',
          color: '#1a237e',
          letterSpacing: 1.5,
          textTransform: 'uppercase',
          letterSpacing: '0.08em',
        }}>
          Health Journal
        </span>
      </div>
      {/* Navigation Bar below logo */}
      <header className="top-navbar" style={{
        width: '100vw',
        margin: 0,
        borderRadius: 0,
        boxShadow: 'none',
        borderBottom: '1.5px solid #e3e8ee',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '0.5rem 0',
        fontFamily: 'Poppins, Arial, sans-serif',
        fontWeight: 600,
        fontSize: '1rem',
      }}>
        <nav className="nav-links" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '1.5rem', fontFamily: 'Poppins, Arial, sans-serif', fontWeight: 600, fontSize: '1rem' }}>
          <Link to="/dashboard">Dashboard</Link>
          <Link to="/exercise">Exercise</Link>
          <Link to="/nutrition">Nutrition</Link>
          <Link to="/medical-details">Medical Details</Link>
        </nav>
        <button className="nav-logout" onClick={handleLogout} style={{ marginLeft: '1.2rem', fontFamily: 'Poppins, Arial, sans-serif', fontWeight: 600, fontSize: '1rem', padding: '0.5rem 1.2rem' }}>Logout</button>
      </header>
    </>
  );
};

export default Navbar;