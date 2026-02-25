'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import useStore from '@/store/useStore';
import Confetti from '@/components/Confetti';
import GrammaChu from '@/components/GrammaChu';

export default function ResultPage() {
  const r = useRouter();
  const { quizScore, selectedTopic } = useStore();
  const [goEasy, setGoEasy] = useState(false);
  const passed = quizScore >= 70;

  useEffect(() => {
    if (!passed) {
      const t = setTimeout(() => { setGoEasy(true); r.replace(`/quiz/${selectedTopic}?type=simple`); }, 2000);
      return () => clearTimeout(t);
    }
  }, [passed, r, selectedTopic]);

  return (
    <main className="mx-auto max-w-2xl p-4">
      <Confetti trigger={passed} />
      <div className="rounded-xl bg-white p-6 text-center shadow-xl dark:bg-zinc-900">
        <GrammaChu mood={passed ? 'happy' : 'encouraging'} />
        <h1 className="mt-3 text-3xl font-bold">Score: {quizScore}%</h1>
        {!passed && <p className="mt-2">Let's try an easier version first! 💪 {goEasy ? 'Redirecting...' : ''}</p>}
        {passed && <div className="mt-4 grid gap-2 md:grid-cols-2"><button className="rounded bg-purple-600 p-3 text-white" onClick={() => r.push('/topics')}>Next Lesson</button><button className="rounded bg-yellow-500 p-3 text-white" onClick={() => r.push(`/videos/${selectedTopic}`)}>Watch Next Video</button></div>}
      </div>
    </main>
  );
}
