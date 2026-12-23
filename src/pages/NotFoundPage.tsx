import { Link } from 'react-router-dom';
export default function NotFoundPage() { return <section className="not-found"><p className="eyebrow">404 · WRONG TURN</p><h1>That page took<br/><em>a rest day.</em></h1><p>We couldn't find the page you're looking for.</p><Link to="/" className="button button-primary">Back to home</Link></section>; }
