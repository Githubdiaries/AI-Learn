'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import useStore from '@/store/useStore';
import Confetti from '@/components/Confetti';
import GrammaChu from '@/components/GrammaChu';

export default function ResultSimplePage() {
  const r = useRouter();
  const { quizScore, selectedTopic, setVideoSource, simpleQuizAttemptCount } = useStore();
  const passed = quizScore >= 70;
  const canReturnMain = simpleQuizAttemptCount > 0 && quizScore >= 75;
  const [showModal, setShowModal] = useState(!passed);

  return (
    <main className="mx-auto max-w-2xl p-4">
      <Confetti trigger={passed} />
      <div className="rounded-xl bg-white p-6 text-center shadow-xl dark:bg-zinc-900">
        <GrammaChu mood={passed ? 'happy' : 'encouraging'} />
        <h1 className="mt-3 text-3xl font-bold">Simple quiz score: {quizScore}%</h1>
        {canReturnMain && <><p className="mt-2">Great job! Now prove it on the main quiz! 🏆</p><button className="mt-3 rounded bg-purple-600 px-5 py-2 text-white" onClick={() => r.push(`/quiz/${selectedTopic}?type=main`)}>Take Main Quiz</button></>}
        {passed && !canReturnMain && <div className="mt-4 grid gap-2 md:grid-cols-2"><button className="rounded bg-purple-600 p-3 text-white" onClick={() => r.push('/topics')}>Next Lesson</button><button className="rounded bg-yellow-500 p-3 text-white" onClick={() => r.push(`/videos/${selectedTopic}`)}>Watch Next Video</button></div>}
      </div>
      {showModal && (
        <div className="fixed inset-0 grid place-items-center bg-black/40 p-4">
          <div className="w-full max-w-md rounded-xl bg-white p-5">
            <h2 className="text-xl font-bold">What would you like to do?</h2>
            <div className="mt-3 grid gap-2">
              <button className="rounded bg-purple-600 p-3 text-white" onClick={() => { setVideoSource('popup'); r.push(`/videos/${selectedTopic}`); }}>Watch Video 🎥</button>
              <button className="rounded border p-3" onClick={() => { setShowModal(false); r.push(`/quiz/${selectedTopic}?type=simple`); }}>Retake Quiz 🔄</button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
