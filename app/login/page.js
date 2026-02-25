'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import useStore from '@/store/useStore';
import GrammaChu from '@/components/GrammaChu';

export default function LoginPage() {
  const r = useRouter();
  const { setCurrentUser } = useStore();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const loginOk = () => {
    const user = { name: (email.split('@')[0] || 'student').toLowerCase(), email };
    localStorage.setItem('authToken', 'mock-token');
    setCurrentUser(user);
    r.push('/dashboard');
  };

  return (
    <main className="flex min-h-screen items-center justify-center p-4">
      <div className="w-full max-w-md rounded-xl bg-white p-6 shadow-xl dark:bg-zinc-900">
        <GrammaChu mood="idle" />
        <h1 className="mt-4 text-center text-3xl font-bold bg-gradient-to-r from-purple-600 to-yellow-500 bg-clip-text text-transparent">Welcome to GrammarPal!</h1>
        <p className="mb-4 text-center text-sm text-zinc-500">Use any email + password demo123</p>
        <form className="space-y-3" onSubmit={(e) => { e.preventDefault(); if (password !== 'demo123') { setError('Wrong credentials'); return; } setError(''); loginOk(); }}>
          <input className="w-full rounded border p-2" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" required />
          <input className="w-full rounded border p-2" type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" required />
          {error && <p className="text-sm text-red-600">{error}</p>}
          <button className="w-full rounded spark-bg py-2 font-semibold text-white" type="submit">Sign in</button>
        </form>
        <button className="mt-3 w-full rounded border py-2" onClick={() => { toast.info('Google mock login'); if (!email) setEmail('google.user@gmail.com'); setPassword('demo123'); loginOk(); }}>Sign in with Google (mock)</button>
      </div>
    </main>
  );
}
