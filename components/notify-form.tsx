'use client';

import { useState, FormEvent } from 'react';
import { notifySchema } from '@/lib/validations';

type SubmitState = 'idle' | 'submitting' | 'success' | 'error';

export function NotifyForm() {
  const [email, setEmail] = useState('');
  const [state, setState] = useState<SubmitState>('idle');
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);

    const parsed = notifySchema.safeParse({ email });
    if (!parsed.success) {
      setError(parsed.error.flatten().fieldErrors.email?.[0] || 'Enter a valid email.');
      return;
    }

    setState('submitting');

    try {
      const response = await fetch('/api/notify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: parsed.data.email }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        setError(data.error || 'Something went wrong. Please try again.');
        setState('error');
        return;
      }

      setState('success');
      setEmail('');
    } catch {
      setError('Network error. Please check your connection and try again.');
      setState('error');
    }
  }

  if (state === 'success') {
    return (
      <p className="text-sm text-paper/90">
        You&apos;re on the list — we&apos;ll let you know the moment we launch.
      </p>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-sm" noValidate>
      <div className="flex items-end gap-3 border-b border-paper/40 pb-2 focus-within:border-blue">
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="your@email.com"
          aria-label="Email address"
          className="flex-1 bg-transparent text-sm text-paper placeholder:text-paper/50 focus:outline-none"
        />
        <button
          type="submit"
          disabled={state === 'submitting'}
          className="shrink-0 text-sm font-medium text-paper transition-colors hover:text-blue disabled:cursor-not-allowed disabled:opacity-60"
        >
          {state === 'submitting' ? 'Sending…' : 'Notify me →'}
        </button>
      </div>
      {error && (
        <p role="alert" className="mt-2 text-xs text-red-400">
          {error}
        </p>
      )}
    </form>
  );
}
