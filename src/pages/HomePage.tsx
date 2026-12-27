import { ArrowRight, CalendarCheck, CheckCircle2, Dumbbell, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import ClassCard from '../components/ClassCard';
import SectionHeading from '../components/SectionHeading';
import { useAppStore } from '../store/useAppStore';

export default function HomePage() {
  const allClasses = useAppStore((s) => s.classes);
  const classes = allClasses.slice(0, 3);
  const categoryCount = new Set(allClasses.map((item) => item.category)).size;
  const levelCount = new Set(allClasses.map((item) => item.level)).size;
  const availableSpots = allClasses.reduce(
    (total, item) => total + Math.max(0, item.capacity - item.booked),
    0,
  );

  return <>
    <section className="hero">
      <div className="hero-copy">
        <p className="eyebrow"><Sparkles size={14} /> YOUR TIME. YOUR PACE.</p>
        <h1>Move better.<br /><em>Feel stronger.</em></h1>
        <p className="hero-description">Find classes that fit your routine, meet inspiring instructors and make every session count.</p>
        <div className="hero-actions">
          <Link to="/classes" className="button button-primary">Explore classes <ArrowRight size={17} /></Link>
          <Link to="/login" className="text-link">Join the community</Link>
        </div>
        <div className="hero-proof">
          <div className="proof-avatars"><span>MK</span><span>AR</span><span>NS</span></div>
          <p><strong>Good energy starts here</strong><br /><small>Find your next favourite class</small></p>
        </div>
      </div>
      <div className="hero-visual">
        <img src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1200&q=85" alt="Athlete training in a bright fitness studio" />
        <div className="floating-note">
          <span className="note-icon"><CalendarCheck size={18} /></span>
          <div><strong>Find your flow</strong><small>Classes for every goal</small></div>
          <CheckCircle2 className="note-check" size={19} />
        </div>
        <div className="hero-stamp">STRONGER<br />TOGETHER<span>✳</span></div>
      </div>
    </section>

    <section className="stats-strip" aria-label="Live class statistics">
      <div><strong>{allClasses.length}</strong><span>classes listed</span></div>
      <div><strong>{categoryCount}</strong><span>class categories</span></div>
      <div><strong>{levelCount}</strong><span>experience levels</span></div>
      <div><strong>{availableSpots}</strong><span>open spots</span></div>
    </section>

    <section className="content-section">
      <div className="section-row">
        <SectionHeading eyebrow="MAKE A MOVE" title="Find your kind of fit" description="A little movement can make a big difference. Start with a class that feels right." />
        <Link to="/classes" className="text-link desktop-link">View all classes <ArrowRight size={16} /></Link>
      </div>
      <div className="class-grid">{classes.map((item) => <ClassCard key={item.id} item={item} />)}</div>
      <div className="mobile-center"><Link to="/classes" className="button button-outline">View all classes <ArrowRight size={16} /></Link></div>
    </section>

    <section className="feature-band">
      <div className="feature-icon"><Dumbbell size={25} /></div>
      <div>
        <p className="eyebrow">A ROUTINE THAT WORKS FOR YOU</p>
        <h2>Small steps. Strong habits.</h2>
        <p>Choose your session, book your spot and show up for yourself.</p>
      </div>
      <Link to="/classes" className="button button-light">Find a class <ArrowRight size={16} /></Link>
    </section>
  </>;
}
