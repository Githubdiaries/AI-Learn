'use client';
import { useParams, useRouter } from 'next/navigation';
import { mockData } from '@/lib/mockData';
import useStore from '@/store/useStore';

export default function LearnTopicPage() {
  const { topic } = useParams();
  const r = useRouter();
  const { setLastTopicAttempted, resetSimpleQuizAttempt, setVideoSource } = useStore();
  const item = mockData[topic]?.lesson;
  if (!item) return <div className="p-6">Topic not found</div>;

  return (
    <main className="mx-auto max-w-4xl p-4">
      <button className="mb-3 rounded border px-3 py-1" onClick={() => r.back()}>← Back</button>
      <div className="rounded-xl bg-white p-5 shadow-xl dark:bg-zinc-900">
        <img src={item.image} alt={item.title} className="h-56 w-full rounded object-cover" />
        <h1 className="mt-3 text-3xl font-bold">{item.title}</h1>
        <p className="mt-3 whitespace-pre-line">{item.content}</p>
        <button className="mt-3 rounded border px-3 py-2" onClick={() => window.speechSynthesis.speak(new SpeechSynthesisUtterance(item.content))}>🔊 Read Aloud</button>
        <div className="mt-5 grid gap-3 md:grid-cols-2">
          <button className="rounded bg-purple-600 py-4 font-semibold text-white" onClick={() => { setVideoSource('learn'); setLastTopicAttempted(topic); r.push(`/videos/${topic}`); }}>Watch Video</button>
          <button className="rounded bg-yellow-500 py-4 font-semibold text-white" onClick={() => { resetSimpleQuizAttempt(); setLastTopicAttempted(topic); r.push(`/quiz/${topic}?type=main`); }}>Practice Quiz</button>
        </div>
      </div>
    </main>
  );
}
