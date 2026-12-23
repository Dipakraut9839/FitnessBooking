import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
export default function Layout() { return <><Navbar/><main className="main-content"><Outlet/></main><footer className="footer"><div className="footer-inner"><span className="brand">fit<span>book</span></span><p>Make time for your wellbeing.</p><small>© 2026 FitBook · Coursework demonstration project</small></div></footer></>; }
