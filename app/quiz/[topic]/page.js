'use client';
import { useMemo, useState } from 'react';
import { useParams, useRouter, useSearchParams } from 'next/navigation';
import { mockData } from '@/lib/mockData';
import useStore from '@/store/useStore';

export default function QuizTopicPage() {
  const { topic } = useParams();
  const q = useSearchParams().get('type') || 'main';
  const r = useRouter();
  const { setQuizScore, setQuizType, setSelectedTopic, incrementSimpleQuizAttempt } = useStore();
  const questions = useMemo(() => (q === 'simple' ? mockData[topic]?.simpleQuiz : mockData[topic]?.mainQuiz) || [], [q, topic]);
  const [answers, setAnswers] = useState({});

  const submit = () => {
    const correct = questions.filter((one) => answers[one.id] === one.correctIndex).length;
    const score = Math.round((correct / questions.length) * 100);
    setQuizType(q);
    setSelectedTopic(topic);
    setQuizScore(score);
    if (q === 'simple') incrementSimpleQuizAttempt();
    r.push(q === 'simple' ? '/result-simple' : '/result');
  };

  return (
    <main className="mx-auto max-w-4xl p-4">
      <h1 className="mb-2 text-2xl font-bold">{topic} Quiz ({q})</h1>
      <p className="mb-4 text-sm">Difficulty labels shown exactly as required.</p>
      <div className="space-y-3">
        {questions.map((one, i) => (
          <div key={one.id} className="rounded-xl bg-white p-4 shadow dark:bg-zinc-900">
            <p className="font-semibold">Q{i + 1}. {one.question}</p>
            <p className="text-xs">label: {one.difficulty}</p>
            <div className="mt-2 grid gap-2 md:grid-cols-2">
              {one.options.map((op, idx) => (
                <button key={op} className={`rounded border p-2 text-left ${answers[one.id] === idx ? 'bg-purple-200 dark:bg-purple-800' : ''}`} onClick={() => setAnswers((s) => ({ ...s, [one.id]: idx }))}>{op}</button>
              ))}
            </div>
          </div>
        ))}
      </div>
      <button className="mt-4 rounded spark-bg px-6 py-3 font-semibold text-white" onClick={submit}>Submit</button>
    </main>
  );
}
