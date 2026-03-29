'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function AuthForm({ mode }: { mode: 'login' | 'signup' }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const router = useRouter();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    router.push('/');
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 w-full max-w-sm">
      <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" className="w-full px-4 py-2.5 bg-surface border border-border rounded-xl text-foreground" />
      <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" className="w-full px-4 py-2.5 bg-surface border border-border rounded-xl text-foreground" />
      <button type="submit" className="w-full py-2.5 bg-accent hover:bg-accent-light rounded-xl font-semibold text-white">{mode === 'login' ? 'Sign In' : 'Sign Up'}</button>
    </form>
  );
}
