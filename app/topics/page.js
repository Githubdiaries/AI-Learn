'use client';
import { useRouter } from 'next/navigation';
import useStore from '@/store/useStore';
import { topicOrder } from '@/lib/mockData';

export default function TopicsPage() {
  const r = useRouter();
  const { setSelectedTopic } = useStore();
  return (
    <main className="mx-auto max-w-5xl p-4">
      <h1 className="mb-4 text-2xl font-bold">Choose Topic</h1>
      <div className="grid gap-3 md:grid-cols-2">
        {topicOrder.map((t) => (
          <button key={t} className="rounded-xl bg-gradient-to-r from-purple-500 to-orange-400 p-8 text-left text-xl font-bold text-white shadow" onClick={() => { setSelectedTopic(t); r.push(`/learn/${t}`); }}>
            {t}
          </button>
        ))}
      </div>
    </main>
  );
}
