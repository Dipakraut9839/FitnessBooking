import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import ClassCard from '../components/ClassCard';
import EmptyState from '../components/EmptyState';
import SectionHeading from '../components/SectionHeading';
import type { FitnessClass } from '../types';
const sample: FitnessClass = { id: 'test-1', title: 'Test Yoga', category: 'Yoga', instructor: 'Maya', date: '2027-01-02', time: '07:00', duration: 60, level: 'All levels', capacity: 10, booked: 4, price: 8, description: 'A test class', image: 'https://example.com/yoga.jpg' };
describe('reusable components', () => {
  it('renders a class title and instructor', () => { render(<MemoryRouter><ClassCard item={sample}/></MemoryRouter>); expect(screen.getByText('Test Yoga')).toBeInTheDocument(); expect(screen.getByText('with Maya')).toBeInTheDocument(); });
  it('shows the number of remaining spots', () => { render(<MemoryRouter><ClassCard item={sample}/></MemoryRouter>); expect(screen.getByText(/6 spots left/)).toBeInTheDocument(); });
  it('renders a section heading', () => { render(<SectionHeading eyebrow="SCHEDULE" title="Find a class" description="Pick a session"/>); expect(screen.getByRole('heading', { name: 'Find a class' })).toBeInTheDocument(); });
  it('renders an empty state message', () => { render(<EmptyState title="Nothing here" message="Try again later"/>); expect(screen.getByText('Try again later')).toBeInTheDocument(); });
  it('links the class card to its detail route', () => { render(<MemoryRouter><ClassCard item={sample}/></MemoryRouter>); expect(screen.getAllByRole('link', { name: /Test Yoga|View Test Yoga/ })[0]).toHaveAttribute('href', '/classes/test-1'); });
});
