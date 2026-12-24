
import { ArrowUpRight, Clock3, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { FitnessClass } from '../types';

export default function ClassCard({ item }: { item: FitnessClass }) {
  const remaining = Math.max(0, item.capacity - item.booked);

  const bookingPercentage =
    item.capacity > 0
      ? Math.min(100, Math.max(0, (item.booked / item.capacity) * 100))
      : 0;

  return (
    <article className="class-card">
      <Link
        to={`/classes/${item.id}`}
        className="card-image-link"
        aria-label={`View ${item.title}`}
      >
        <img
          className="card-image"
          src={item.image}
          alt={`${item.category} fitness class`}
          loading="lazy"
        />
        <span className="category-pill">{item.category}</span>
        <span className="image-arrow">
          <ArrowUpRight size={18} />
        </span>
      </Link>

      <div className="card-body">
        <div className="card-meta">
          <span>{item.level}</span>
          <span>·</span>
          <span>{item.duration} min</span>
        </div>

        <h3>
          <Link to={`/classes/${item.id}`}>{item.title}</Link>
        </h3>

        <p className="instructor">with {item.instructor}</p>

        <div className="card-bottom">
          <span className="class-time">
            <Clock3 size={15} />
            {item.date} · {item.time}
          </span>
          <span className="price">${item.price}</span>
        </div>

        <div className="seats">
          <span>
            <Users size={14} />
            {remaining} spots left
          </span>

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
    </article>
  );
}
