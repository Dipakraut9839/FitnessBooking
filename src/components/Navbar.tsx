
import { Dumbbell, LogOut, Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAppStore } from '../store/useAppStore';

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const user = useAppStore((s) => s.user);
  const logout = useAppStore((s) => s.logout);
  const navigate = useNavigate();

  const closeMenu = () => setOpen(false);

  const signOut = () => {
    logout();
    closeMenu();
    navigate('/');
  };

  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeMenu();
      }
    };

    window.addEventListener('keydown', handleEscape);

    return () => {
      window.removeEventListener('keydown', handleEscape);
    };
  }, []);

  return (
    <header className="topbar">
      <div className="nav-wrap">
        <Link to="/" className="brand" onClick={closeMenu}>
          <span className="brand-mark">
            <Dumbbell size={19} />
          </span>
          fit<span>book</span>
        </Link>

        <button
          className="menu-toggle"
          aria-label={open ? 'Close navigation' : 'Open navigation'}
          aria-expanded={open}
          aria-controls="main-navigation"
          onClick={() => setOpen((previous) => !previous)}
        >
          {open ? <X /> : <Menu />}
        </button>

        <nav
          id="main-navigation"
          className={open ? 'nav-links open' : 'nav-links'}
          aria-label="Main navigation"
        >
          <NavLink to="/classes" onClick={closeMenu}>
            Explore classes
          </NavLink>

          {user && (
            <NavLink to="/bookings" onClick={closeMenu}>
              My bookings
            </NavLink>
          )}

          {user?.role === 'admin' && (
            <NavLink to="/admin" onClick={closeMenu}>
              Manage
            </NavLink>
          )}

          {user ? (
            <button className="nav-login" onClick={signOut}>
              <LogOut size={15} />
              Sign out
            </button>
          ) : (
            <Link
              className="nav-login"
              to="/login"
              onClick={closeMenu}
            >
              Log in <span>↗</span>
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
}
