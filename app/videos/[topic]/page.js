'use client';
import { useParams, useRouter } from 'next/navigation';
import { mockData } from '@/lib/mockData';
import useStore from '@/store/useStore';

export default function VideosPage() {
  const { topic } = useParams();
  const r = useRouter();
  const { videoSource } = useStore();
  const videos = mockData[topic]?.videos || [];
  return (
    <main className="mx-auto max-w-5xl p-4">
      <h1 className="mb-3 text-2xl font-bold">{topic} videos</h1>
      <div className="grid gap-4 md:grid-cols-3">
        {videos.map((v) => (
          <div key={v.url} className="rounded-xl border-4 border-amber-300 bg-amber-50 p-3 shadow">
            <p className="mb-2 font-semibold">{v.title}</p>
            <iframe src={v.url} title={v.title} className="aspect-video w-full rounded" allowFullScreen />
          </div>
        ))}
      </div>
      <button className="mt-4 rounded bg-emerald-600 px-5 py-2 text-white" onClick={() => r.push(videoSource === 'popup' ? `/quiz/${topic}?type=simple` : `/learn/${topic}`)}>Done Watching ✅</button>
    </main>
  );
}
