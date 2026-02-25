'use client';
import { useState } from 'react';
import { toast } from 'sonner';
import GrammaChu from '@/components/GrammaChu';

export default function HelpPage() {
  const [txt, setTxt] = useState('');
  return (
    <main className="mx-auto max-w-2xl p-4">
      <div className="rounded-xl bg-white p-6 shadow-xl dark:bg-zinc-900">
        <GrammaChu mood="happy" />
        <h1 className="mt-3 text-2xl font-bold">Help</h1>
        <textarea className="mt-3 h-40 w-full rounded border p-2" value={txt} onChange={(e) => setTxt(e.target.value)} placeholder="Describe problem" />
        <button className="mt-3 rounded spark-bg px-5 py-2 text-white" onClick={() => { const list = JSON.parse(localStorage.getItem('helpRequests') || '[]'); list.push({ txt, at: Date.now() }); localStorage.setItem('helpRequests', JSON.stringify(list)); toast.success('Saved!'); setTxt(''); }}>Submit</button>
      </div>
    </main>
  );
}
