import { create } from 'zustand';
import type { Booking, FitnessClass, User } from '../types';
interface AppState {
  classes: FitnessClass[]; bookings: Booking[]; user: User | null; token: string | null;
  setClasses: (classes: FitnessClass[]) => void; addClass: (item: FitnessClass) => void;
  updateClass: (item: FitnessClass) => void; deleteClass: (id: string) => void;
  bookClass: (classId: string) => void; cancelBooking: (id: string) => void;
  login: (email: string, role: 'member' | 'admin') => void; logout: () => void;
}
const savedUser = localStorage.getItem('fitbook-user');
const savedToken = localStorage.getItem('fitbook-token');
const savedBookings = localStorage.getItem('fitbook-bookings');
export const useAppStore = create<AppState>((set, get) => ({
  classes: [], bookings: savedBookings ? JSON.parse(savedBookings) as Booking[] : [],
  user: savedUser ? JSON.parse(savedUser) as User : null, token: savedToken,
  setClasses: (classes) => set({ classes }),
  addClass: (item) => set((state) => ({ classes: [item, ...state.classes] })),
  updateClass: (item) => set((state) => ({ classes: state.classes.map((c) => c.id === item.id ? item : c) })),
  deleteClass: (id) => set((state) => ({ classes: state.classes.filter((c) => c.id !== id), bookings: state.bookings.filter((b) => b.classId !== id) })),
  bookClass: (classId) => {
    const { user, classes, bookings } = get();
    if (!user || bookings.some((b) => b.classId === classId && b.userEmail === user.email)) return;
    const selected = classes.find((c) => c.id === classId);
    if (!selected || selected.booked >= selected.capacity) return;
    const next = [...bookings, { id: crypto.randomUUID(), classId, userEmail: user.email, bookedAt: new Date().toISOString() }];
    localStorage.setItem('fitbook-bookings', JSON.stringify(next));
    set({ bookings: next, classes: classes.map((c) => c.id === classId ? { ...c, booked: c.booked + 1 } : c) });
  },
  cancelBooking: (id) => {
    const booking = get().bookings.find((b) => b.id === id);
    const next = get().bookings.filter((b) => b.id !== id);
    localStorage.setItem('fitbook-bookings', JSON.stringify(next));
    set({ bookings: next, classes: get().classes.map((c) => c.id === booking?.classId ? { ...c, booked: Math.max(0, c.booked - 1) } : c) });
  },
  login: (email, role) => {
    const user: User = { email, role, name: email.split('@')[0].replace(/[._-]/g, ' ') };
    const token = `demo-${btoa(email)}-${Date.now()}`;
    localStorage.setItem('fitbook-user', JSON.stringify(user)); localStorage.setItem('fitbook-token', token);
    set({ user, token });
  },
  logout: () => { localStorage.removeItem('fitbook-user'); localStorage.removeItem('fitbook-token'); set({ user: null, token: null }); }
}));
