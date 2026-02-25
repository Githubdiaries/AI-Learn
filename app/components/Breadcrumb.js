'use client';
import { usePathname } from 'next/navigation';
import useStore from '@/store/useStore';

export default function Breadcrumb() {
  const p = usePathname();
  const { selectedClass, selectedTopic } = useStore();
  if (p === '/login') return null;
  return (
    <div className="border-b bg-white/50 px-4 py-2 text-xs dark:bg-black/20">
      Class {selectedClass ?? '-'} → Topic {selectedTopic ?? '-'} → {p.includes('/quiz') ? 'Quiz' : p.includes('/learn') ? 'Learn' : 'Flow'}
    </div>
  );
}
