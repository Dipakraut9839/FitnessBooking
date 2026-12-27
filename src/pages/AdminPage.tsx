import { useState } from 'react';
import type { FormEvent } from 'react';
import { Pencil, Plus, Trash2 } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { saveClassRecord } from '../services/classService';
import { useAppStore } from '../store/useAppStore';
import type { FitnessClass } from '../types';

const blank: FitnessClass = {
  id: '', title: '', category: 'Yoga', instructor: '', date: '2027-01-07', time: '09:00',
  duration: 45, level: 'All levels', capacity: 16, booked: 0, price: 9, description: '',
  image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=900&q=80',
};

export default function AdminPage() {
  const classes = useAppStore((s) => s.classes);
  const add = useAppStore((s) => s.addClass);
  const update = useAppStore((s) => s.updateClass);
  const remove = useAppStore((s) => s.deleteClass);
  const [form, setForm] = useState<FitnessClass>(blank);
  const [editing, setEditing] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  const change = (key: keyof FitnessClass, value: string | number) => {
    setForm((current) => ({ ...current, [key]: value }));
    setError('');
    setNotice('');
  };

  const reset = () => {
    setForm(blank);
    setEditing(false);
    setError('');
  };

  const submit = async (e: FormEvent) => {
    e.preventDefault();

    if (form.title.trim().length < 3) {
      setError('Class name must be at least 3 characters.');
      return;
    }
    if (!form.instructor.trim()) {
      setError('Enter an instructor name.');
      return;
    }
    if (!form.date || !form.time) {
      setError('Choose a date and time.');
      return;
    }
    if (!Number.isInteger(form.duration) || form.duration < 1) {
      setError('Duration must be a whole number greater than zero.');
      return;
    }
    if (!Number.isInteger(form.capacity) || form.capacity < 1) {
      setError('Capacity must be a whole number greater than zero.');
      return;
    }
    if (form.capacity < form.booked) {
      setError(`Capacity cannot be lower than the ${form.booked} existing bookings.`);
      return;
    }
    if (!Number.isFinite(form.price) || form.price < 0) {
      setError('Price must be a valid number and cannot be negative.');
      return;
    }

    const record = { ...form, id: editing ? form.id : `fc-${Date.now()}` };
    await saveClassRecord(record);
    if (editing) update(record);
    else add(record);
    setNotice(editing ? 'Class updated.' : 'Class created.');
    reset();
  };

  const edit = (item: FitnessClass) => {
    setForm(item);
    setEditing(true);
    setError('');
    setNotice('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const deleteItem = (id: string) => {
    if (window.confirm('Delete this class? Related bookings will also be removed.')) {
      remove(id);
      setNotice('Class deleted.');
      if (form.id === id) reset();
    }
  };

  return (
    <section className="page-section">
      <SectionHeading eyebrow="ADMIN WORKSPACE" title="Manage classes" description="Create, update and remove sessions from the class schedule." />
      <div className="admin-layout">
        <form className="admin-form" onSubmit={submit} noValidate>
          <div className="admin-form-title">
            <span><Plus size={18} /></span>
            <h3>{editing ? 'Edit class' : 'Add a class'}</h3>
          </div>

          <label htmlFor="class-title">Class name</label>
          <input id="class-title" value={form.title} onChange={(e) => change('title', e.target.value)} placeholder="e.g. Evening Yoga" required />

          <div className="form-two">
            <div>
              <label htmlFor="category">Category</label>
              <select id="category" value={form.category} onChange={(e) => change('category', e.target.value)}>
                {['Yoga', 'HIIT', 'Cycling', 'Strength', 'Pilates', 'Boxing', 'Dance', 'Wellness'].map((v) => <option key={v}>{v}</option>)}
              </select>
            </div>
            <div>
              <label htmlFor="instructor">Instructor</label>
              <input id="instructor" value={form.instructor} onChange={(e) => change('instructor', e.target.value)} required />
            </div>
          </div>

          <div className="form-two">
            <div>
              <label htmlFor="date">Date</label>
              <input id="date" type="date" value={form.date} onChange={(e) => change('date', e.target.value)} required />
            </div>
            <div>
              <label htmlFor="time">Time</label>
              <input id="time" type="time" value={form.time} onChange={(e) => change('time', e.target.value)} required />
            </div>
          </div>

          <div className="form-three">
            <div>
              <label htmlFor="duration">Minutes</label>
              <input id="duration" type="number" min="1" step="1" value={form.duration} onChange={(e) => change('duration', Number(e.target.value))} />
            </div>
            <div>
              <label htmlFor="capacity">Capacity</label>
              <input id="capacity" type="number" min="1" step="1" value={form.capacity} onChange={(e) => change('capacity', Number(e.target.value))} />
            </div>
            <div>
              <label htmlFor="price">Price ($)</label>
              <input id="price" type="number" min="0" step="0.01" value={form.price} onChange={(e) => change('price', Number(e.target.value))} />
            </div>
          </div>

          <label htmlFor="level">Level</label>
          <select id="level" value={form.level} onChange={(e) => change('level', e.target.value)}>
            {['Beginner', 'All levels', 'Intermediate', 'Advanced'].map((v) => <option key={v}>{v}</option>)}
          </select>

          <label htmlFor="description">Description</label>
          <textarea id="description" rows={3} value={form.description} onChange={(e) => change('description', e.target.value)} placeholder="Describe the session..." />

          <label htmlFor="image">Image URL</label>
          <input id="image" type="url" value={form.image} onChange={(e) => change('image', e.target.value)} />

          {error && <p className="field-error" role="alert">{error}</p>}
          {notice && <p className="success-message" role="status" aria-live="polite">{notice}</p>}

          <div className="form-actions">
            <button className="button button-primary" type="submit">{editing ? 'Save changes' : 'Create class'}</button>
            {editing && <button className="button button-outline" type="button" onClick={reset}>Cancel</button>}
          </div>
          <p className="form-hint">Changes are held in client-side state and may reset when the page is refreshed.</p>
        </form>

        <div className="admin-table-wrap">
          <div className="admin-table-heading">
            <h3>Class schedule</h3>
            <span>{classes.length} classes</span>
          </div>
          <div className="admin-table">
            {classes.map((item) => (
              <div className="admin-class-row" key={item.id}>
                <div>
                  <strong>{item.title}</strong>
                  <small>{item.category} · {item.date} · {item.time}</small>
                </div>
                <div className="admin-row-actions">
                  <button className="icon-button" aria-label={`Edit ${item.title}`} onClick={() => edit(item)}><Pencil size={16} /></button>
                  <button className="icon-button danger" aria-label={`Delete ${item.title}`} onClick={() => deleteItem(item.id)}><Trash2 size={16} /></button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
