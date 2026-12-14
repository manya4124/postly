import { NavLink, Link } from 'react-router-dom';
import { Feather, Inbox, LayoutTemplate, Sparkles, User } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user } = useAuth();

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="brand">
          <span className="brand-stamp">P</span>
          <span>POSTLY</span>
        </Link>

        <nav className="nav-links" aria-label="Main navigation">
          <NavLink to="/" end className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
            Post Office
          </NavLink>
          <NavLink to="/studio" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
            <Sparkles size={14} style={{ verticalAlign: '-2px', marginRight: 5 }} />
            Studio
          </NavLink>
          <NavLink to="/templates" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
            <LayoutTemplate size={14} style={{ verticalAlign: '-2px', marginRight: 5 }} />
            Templates
          </NavLink>
          <NavLink to="/dashboard" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
            <Inbox size={14} style={{ verticalAlign: '-2px', marginRight: 5 }} />
            Mailbox
          </NavLink>
          <NavLink
            to="/letter/autumn-in-kyoto"
            className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
          >
            Recipient Demo
          </NavLink>
        </nav>

        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <Link to="/login" className="btn btn-outline btn-sm">
            <User size={14} />
            {user ? user.name.split(' ')[0] : 'Sign In'}
          </Link>
          <Link to="/studio" className="btn btn-primary btn-sm">
            <Feather size={14} />
            Write Letter
          </Link>
        </div>
      </div>
    </header>
  );
}
