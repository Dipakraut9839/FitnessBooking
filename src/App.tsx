import { useEffect, useState } from 'react';
import { HashRouter, Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import ProtectedRoute from './components/ProtectedRoute';
import { getClasses } from './services/classService';
import { useAppStore } from './store/useAppStore';
import HomePage from './pages/HomePage';
import ClassesPage from './pages/ClassesPage';
import ClassDetailsPage from './pages/ClassDetailsPage';
import LoginPage from './pages/LoginPage';
import BookingsPage from './pages/BookingsPage';
import AdminPage from './pages/AdminPage';
import NotFoundPage from './pages/NotFoundPage';
function AppRoutes() {
  const setClasses = useAppStore((s) => s.setClasses); const [loading, setLoading] = useState(true); const [error, setError] = useState('');
  useEffect(() => { let active = true; getClasses().then((data) => { if (active) setClasses(data); }).catch((err: unknown) => { if (active) setError(err instanceof Error ? err.message : 'Unable to load classes.'); }).finally(() => { if (active) setLoading(false); }); return () => { active = false; }; }, [setClasses]);
  if (loading) return <div className="app-state"><span className="loader"/><p>Getting your classes ready...</p></div>;
  if (error) return <div className="app-state"><h2>Something went wrong</h2><p>{error}</p><button className="button button-primary" onClick={() => window.location.reload()}>Try again</button></div>;
  return <Routes><Route element={<Layout/>}><Route index element={<HomePage/>}/><Route path="classes" element={<ClassesPage/>}/><Route path="classes/:id" element={<ClassDetailsPage/>}/><Route path="login" element={<LoginPage/>}/><Route element={<ProtectedRoute/>}><Route path="bookings" element={<BookingsPage/>}/></Route><Route element={<ProtectedRoute admin/>}><Route path="admin" element={<AdminPage/>}/></Route><Route path="*" element={<NotFoundPage/>}/></Route></Routes>;
}
export default function App() { return <HashRouter><AppRoutes/></HashRouter>; }
