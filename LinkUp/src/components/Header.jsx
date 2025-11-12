// src/components/Header.jsx
import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { Search, Bell, MessageCircle, User, Briefcase, Users, LogOut } from 'lucide-react';

function Header() {
  const { currentUser, userProfile, logout, loading } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logout();
      navigate('/');
    } catch (error) {
      console.error('Failed to log out:', error);
    }
  };

  // Show loading state
  if (loading) {
    return (
      <header className="header">
        <div className="header-container">
          <Link to="/" className="logo">
            <span className="logo-text">LinkUp</span>
          </Link>
          <div>Loading...</div>
        </div>
      </header>
    );
  }

  // If no user is logged in, show minimal header
  if (!currentUser) {
    return (
      <header className="header">
        <div className="header-container">
          <Link to="/" className="logo">
            <span className="logo-text">LinkUp</span>
          </Link>
          <nav className="nav">
            <Link to="/login" className="nav-item">
              Sign In
            </Link>
            <Link to="/signup" className="nav-item btn-primary">
              Join Now
            </Link>
          </nav>
        </div>
      </header>
    );
  }

  // If user is logged in, show full header
  return (
    <header className="header">
      <div className="header-container">
        <Link to="/" className="logo">
          <span className="logo-text">LinkUp</span>
        </Link>

        <div className="search-bar">
          <Search size={20} />
          <input type="text" placeholder="Search..." />
        </div>

        <nav className="nav">
          <Link to="/" className={`nav-item ${location.pathname === '/' ? 'active' : ''}`}>
            <User size={20} />
            <span>Home</span>
          </Link>
          
          <Link to="/network" className={`nav-item ${location.pathname === '/network' ? 'active' : ''}`}>
            <Users size={20} />
            <span>My Network</span>
          </Link>
          
          <Link to="/jobs" className={`nav-item ${location.pathname === '/jobs' ? 'active' : ''}`}>
            <Briefcase size={20} />
            <span>Jobs</span>
          </Link>
          
          <Link to="/messaging" className={`nav-item ${location.pathname === '/messaging' ? 'active' : ''}`}>
            <MessageCircle size={20} />
            <span>Messaging</span>
          </Link>
          
          <div className="nav-item">
            <Bell size={20} />
            <span>Notifications</span>
          </div>

          <Link to="/profile" className="nav-item profile">
            <img 
              src={userProfile?.photoURL || '/default-avatar.png'} 
              alt="Profile" 
              className="avatar-small"
              onError={(e) => {
                e.target.src = '/default-avatar.png';
              }}
            />
            <span>Me</span>
          </Link>

          <button onClick={handleLogout} className="nav-item logout">
            <LogOut size={20} />
            <span>Logout</span>
          </button>
        </nav>
      </div>
    </header>
  );
}

export default Header;