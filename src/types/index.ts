export interface FitnessClass {
  id: string; title: string; category: string; instructor: string; date: string; time: string;
  duration: number; level: 'Beginner' | 'All levels' | 'Intermediate' | 'Advanced';
  capacity: number; booked: number; price: number; description: string; image: string;
}
export interface Booking { id: string; classId: string; userEmail: string; bookedAt: string; }
export interface User { name: string; email: string; role: 'member' | 'admin'; }
