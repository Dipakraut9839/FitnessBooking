import { ArrowLeft, CalendarDays, Clock3, MapPin, Users } from 'lucide-react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useAppStore } from '../store/useAppStore';

export default function ClassDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const item = useAppStore((s) => s.classes.find((c) => c.id === id));
  const user = useAppStore((s) => s.user);
  const bookClass = useAppStore((s) => s.bookClass);
  const bookings = useAppStore((s) => s.bookings);

  if (!item) {
    return (
      <section className="page-section">
        <Link to="/classes" className="back-link"><ArrowLeft size={16} /> Back to classes</Link>
        <div className="empty-state"><h2>Class not found</h2><p>This class may have been removed.</p></div>
      </section>
    );
  }

  const booked = bookings.some((b) => b.classId === item.id && b.userEmail === user?.email);
  const full = item.booked >= item.capacity;
  const remaining = Math.max(0, item.capacity - item.booked);
  const bookingPercentage = item.capacity > 0
    ? Math.min(100, Math.max(0, (item.booked / item.capacity) * 100))
    : 0;

  const handleBook = () => {
    if (!user) {
      navigate('/login', { state: { from: `/classes/${item.id}` } });
      return;
    }
    bookClass(item.id);
  };

  return (
    <section className="page-section detail-page">
      <Link to="/classes" className="back-link"><ArrowLeft size={16} /> Back to classes</Link>
      <div className="detail-layout">
        <div className="detail-photo">
          <img src={item.image} alt={`${item.category} class session`} />
          <span className="category-pill">{item.category}</span>
        </div>
        <div className="detail-info">
          <p className="eyebrow">{item.level.toUpperCase()} · {item.duration} MINUTES</p>
          <h1>{item.title}</h1>
          <p className="detail-description">{item.description}</p>

          <div className="detail-facts">
            <div><CalendarDays /><span><small>DATE & TIME</small><strong>{item.date} · {item.time}</strong></span></div>
            <div><Clock3 /><span><small>DURATION</small><strong>{item.duration} minutes</strong></span></div>
            <div><Users /><span><small>INSTRUCTOR</small><strong>{item.instructor}</strong></span></div>
            <div><MapPin /><span><small>LOCATION</small><strong>FitBook Studio, Kathmandu</strong></span></div>
          </div>

          <div className="booking-panel">
            <div>
              <small>CLASS PRICE</small>
              <strong className="detail-price">${item.price}</strong>
              <small>{remaining} {remaining === 1 ? 'spot' : 'spots'} remaining</small>
              <div className="seats">
                <span><Users size={14} /> {item.booked} / {item.capacity} booked</span>
                <span
                  className="seat-track"
                  role="progressbar"
                  aria-label={`${item.title} booking capacity`}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={bookingPercentage}
                >
                  <i style={{ width: `${bookingPercentage}%` }} />
                </span>
              </div>
            </div>
            <button className="button button-primary" onClick={handleBook} disabled={booked || full}>
              {booked ? 'Already booked' : full ? 'Class is full' : user ? 'Book this class' : 'Log in to book'}
            </button>
          </div>

          {booked && <p className="success-message" role="status">You're booked in. View it in My bookings.</p>}
          {!booked && full && <p className="field-error" role="status">This class is fully booked. Explore other sessions to find an available spot.</p>}
        </div>
      </div>
    </section>
  );
}
