import { CalendarCheck, Clock3, XCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import EmptyState from '../components/EmptyState';
import SectionHeading from '../components/SectionHeading';
import { useAppStore } from '../store/useAppStore';
export default function BookingsPage() {
  const user = useAppStore((s) => s.user); const bookings = useAppStore((s) => s.bookings); const classes = useAppStore((s) => s.classes); const cancel = useAppStore((s) => s.cancelBooking);
  const mine = bookings.filter((b) => b.userEmail === user?.email);
  return <section className="page-section"><SectionHeading eyebrow="YOUR SCHEDULE" title="My bookings" description="Your upcoming sessions, all in one place."/>{mine.length ? <div className="booking-list">{mine.map((booking) => { const item = classes.find((c) => c.id === booking.classId); if (!item) return null; return <article className="booking-row" key={booking.id}><img src={item.image} alt=""/><div className="booking-row-main"><span className="category-text">{item.category}</span><h3>{item.title}</h3><p><CalendarCheck size={15}/>{item.date} · {item.time} <span>·</span><Clock3 size={15}/>{item.duration} min</p></div><strong>${item.price}</strong><button className="icon-button" aria-label={`Cancel ${item.title} booking`} onClick={() => { if (window.confirm('Cancel this booking?')) cancel(booking.id); }}><XCircle size={19}/></button></article>; })}</div> : <EmptyState title="No bookings yet" message="Your next great session is waiting. Explore classes to reserve your spot."/>}<div className="booking-cta"><Link to="/classes" className="button button-primary">Explore classes</Link></div></section>;
}
