'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import useStore from '@/store/useStore';

export default function Dashboard() {
  const r = useRouter();
  const { currentUser, lastTopicAttempted } = useStore();
  useEffect(() => { if (!localStorage.getItem('authToken')) r.replace('/login'); }, [r]);
  return (
    <main className="mx-auto max-w-3xl p-4">
      <div className="rounded-xl bg-white p-6 shadow-xl dark:bg-zinc-900">
        <h2 className="text-3xl font-bold">Welcome {currentUser?.name || 'student'} 👋</h2>
        <p className="mt-2">Last topic attempted: {lastTopicAttempted || 'None yet'}</p>
        <button className="mt-5 w-full rounded spark-bg py-4 text-xl font-semibold text-white" onClick={() => r.push('/classes')}>Start Learning</button>
      </div>
    </main>
  );
}
