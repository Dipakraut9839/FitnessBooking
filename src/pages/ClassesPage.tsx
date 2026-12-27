import { Search, SlidersHorizontal } from 'lucide-react';
import { useMemo, useState } from 'react';
import ClassCard from '../components/ClassCard';
import EmptyState from '../components/EmptyState';
import SectionHeading from '../components/SectionHeading';
import { useAppStore } from '../store/useAppStore';

export default function ClassesPage() {
  const classes = useAppStore((s) => s.classes);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [level, setLevel] = useState('All');

  const categories = ['All', ...Array.from(new Set(classes.map((c) => c.category)))];
  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase();
    return classes.filter((c) =>
      `${c.title} ${c.instructor} ${c.category}`.toLowerCase().includes(query) &&
      (category === 'All' || c.category === category) &&
      (level === 'All' || c.level === level),
    );
  }, [classes, search, category, level]);

  const hasActiveFilters = search.trim().length > 0 || category !== 'All' || level !== 'All';
  const clearFilters = () => {
    setSearch('');
    setCategory('All');
    setLevel('All');
  };

  return (
    <section className="page-section">
      <SectionHeading
        eyebrow="THE CLASS SCHEDULE"
        title="Find your next session"
        description="From mindful movement to high-energy workouts, there's a class for every mood."
      />

      <div className="filter-panel">
        <label className="search-box">
          <Search size={18} />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search classes or instructors"
            aria-label="Search classes or instructors"
          />
        </label>
        <label className="filter-select">
          <SlidersHorizontal size={16} />
          <select value={category} onChange={(e) => setCategory(e.target.value)} aria-label="Filter by category">
            {categories.map((c) => <option key={c}>{c}</option>)}
          </select>
        </label>
        <label className="filter-select">
          <select value={level} onChange={(e) => setLevel(e.target.value)} aria-label="Filter by level">
            <option>All</option>
            {['Beginner', 'All levels', 'Intermediate', 'Advanced'].map((l) => <option key={l}>{l}</option>)}
          </select>
        </label>
        {hasActiveFilters && (
          <button className="button button-outline" type="button" onClick={clearFilters}>
            Clear filters
          </button>
        )}
      </div>

      <p className="results-count" role="status" aria-live="polite" aria-atomic="true">
        Showing <strong>{filtered.length}</strong> of {classes.length} classes
      </p>

      {filtered.length ? (
        <div className="class-grid">
          {filtered.map((item) => <ClassCard key={item.id} item={item} />)}
        </div>
      ) : (
        <EmptyState title="No classes found" message="Try changing your search or filters." />
      )}
    </section>
  );
}
