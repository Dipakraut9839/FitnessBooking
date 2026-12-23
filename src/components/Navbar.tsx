import { Dumbbell, LogOut, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAppStore } from '../store/useAppStore';
export default function Navbar() {
  const [open, setOpen] = useState(false); const user = useAppStore((s) => s.user); const logout = useAppStore((s) => s.logout); const navigate = useNavigate();
  const signOut = () => { logout(); setOpen(false); navigate('/'); };
  return <header className="topbar"><div className="nav-wrap"><Link to="/" className="brand" onClick={() => setOpen(false)}><span className="brand-mark"><Dumbbell size={19}/></span>fit<span>book</span></Link>
    <button className="menu-toggle" aria-label="Toggle navigation" onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</button>
    <nav className={open ? 'nav-links open' : 'nav-links'} aria-label="Main navigation">
      <NavLink to="/classes" onClick={() => setOpen(false)}>Explore classes</NavLink>
      {user && <NavLink to="/bookings" onClick={() => setOpen(false)}>My bookings</NavLink>}
      {user?.role === 'admin' && <NavLink to="/admin" onClick={() => setOpen(false)}>Manage</NavLink>}
      {user ? <button className="nav-login" onClick={signOut}><LogOut size={15}/> Sign out</button> : <Link className="nav-login" to="/login" onClick={() => setOpen(false)}>Log in <span>↗</span></Link>}
    </nav></div></header>;
}
