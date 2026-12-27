import { ArrowRight, Dumbbell, ShieldCheck } from 'lucide-react';
import { useState } from 'react';
import type { FormEvent } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAppStore } from '../store/useAppStore';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [role, setRole] = useState<'member' | 'admin'>('member');
  const [error, setError] = useState('');
  const login = useAppStore((s) => s.login);
  const navigate = useNavigate();
  const location = useLocation();

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const normalizedEmail = email.trim().toLowerCase();

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
      setError('Enter a valid email address, such as name@example.com.');
      return;
    }

    setError('');
    login(normalizedEmail, role);
    navigate(
      (location.state as { from?: string } | null)?.from ||
        (role === 'admin' ? '/admin' : '/bookings'),
      { replace: true },
    );
  };

  return (
    <section className="login-layout">
      <div className="login-art">
        <div className="login-art-content">
          <span className="brand-mark"><Dumbbell /></span>
          <p className="eyebrow">YOUR NEXT CHAPTER STARTS HERE</p>
          <h1>Show up for<br /><em>yourself.</em></h1>
          <p>Build a routine that gives you energy, confidence and room to grow.</p>
        </div>
      </div>

      <div className="login-form-wrap">
        <form className="login-form" onSubmit={submit} noValidate>
          <p className="eyebrow">WELCOME TO FITBOOK</p>
          <h2>Let's get moving.</h2>
          <p className="muted">Use any valid email to try the demo login.</p>

          <label htmlFor="email">Email address</label>
          <input
            id="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (error) setError('');
            }}
            placeholder="you@example.com"
            required
            aria-invalid={Boolean(error)}
            aria-describedby={error ? 'login-error' : undefined}
          />
          {error && <p className="field-error" id="login-error" role="alert">{error}</p>}

          <label htmlFor="role">Demo account type</label>
          <select id="role" value={role} onChange={(e) => setRole(e.target.value as 'member' | 'admin')}>
            <option value="member">Member</option>
            <option value="admin">Administrator</option>
          </select>

          <div className="demo-note">
            <ShieldCheck size={17} />
            <span>Demo authentication only. No password is required and no real account is created.</span>
          </div>
          <button className="button button-primary full-button" type="submit">
            Continue <ArrowRight size={17} />
          </button>
        </form>
      </div>
    </section>
  );
}
