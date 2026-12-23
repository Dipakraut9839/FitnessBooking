import { CalendarDays } from 'lucide-react';
export default function EmptyState({ title, message }: { title: string; message: string }) { return <div className="empty-state"><span><CalendarDays size={24}/></span><h3>{title}</h3><p>{message}</p></div>; }
