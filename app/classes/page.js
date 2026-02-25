'use client';
import { useRouter } from 'next/navigation';
import useStore from '@/store/useStore';

export default function ClassesPage() {
  const r = useRouter();
  const { setSelectedClass } = useStore();
  return (
    <main className="mx-auto max-w-5xl p-4">
      <h1 className="mb-4 text-2xl font-bold">Choose Class</h1>
      <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
        {[1, 2, 3, 4, 5, 6, 7].map((c) => (
          <button key={c} className="rounded-xl spark-bg p-8 text-2xl font-bold text-white shadow" onClick={() => { setSelectedClass(c); r.push('/topics'); }}>
            Class {c}
          </button>
        ))}
      </div>
    </main>
  );
}
