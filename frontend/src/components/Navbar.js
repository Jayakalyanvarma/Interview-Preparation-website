import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Navbar.css';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          📚 Interview Prep
        </Link>

        <div className="navbar-menu">
          <Link to="/" className="navbar-link">
            Home
          </Link>
          <Link to="/chatbot" className="navbar-link">
            AI Chatbot
          </Link>

          {user && user.roles && user.roles.includes('ADMIN') && (
            <Link to="/admin" className="navbar-link admin-link">
              Admin Panel
            </Link>
          )}

          {user ? (
            <div className="navbar-user">
              <span className="user-name">👤 {user.username}</span>
              <button onClick={handleLogout} className="logout-button">
                Logout
              </button>
            </div>
          ) : (
            <Link to="/auth" className="navbar-link auth-link">
              Login
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

