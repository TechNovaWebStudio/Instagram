
'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

import {
  Mail,
  Loader2,
  ShieldCheck
} from 'lucide-react';

import api, { errMsg } from '@/services/api';
import PasswordInput from '@/components/ui/PasswordInput';

export default function AdminLogin() {
  const router = useRouter();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [checking, setChecking] = useState(true);

  // ==========================================
  // CHECK EXISTING ADMIN SESSION
  // ==========================================

  useEffect(() => {
    let active = true;

    async function checkSession() {
      try {
        await api.get('/admin/profile');

        if (active) {
          router.replace('/admin/dashboard');
        }

      } catch (error) {
        // No active session: show login form

      } finally {
        if (active) {
          setChecking(false);
        }
      }
    }

    checkSession();

    return () => {
      active = false;
    };

  }, [router]);

  // ==========================================
  // EMAIL VALIDATION
  // ==========================================

  function validateEmail(value) {
    return /^\S+@\S+\.\S+$/.test(value);
  }

  // ==========================================
  // ADMIN LOGIN
  // ==========================================

  async function submit(e) {
    e.preventDefault();

    if (busy) return;

    setError('');

    const cleanEmail = email.trim().toLowerCase();

    if (!cleanEmail || !validateEmail(cleanEmail)) {
      setError('Enter a valid admin email.');
      return;
    }

    if (!password) {
      setError('Enter your password.');
      return;
    }

    setBusy(true);

    try {
      const response = await api.post(
        '/admin/login',
        {
          email: cleanEmail,
          password
        }
      );

      if (response.status === 200) {
        router.replace('/admin/dashboard');
        router.refresh();
      }

    } catch (err) {
      setError(errMsg(err));
      setBusy(false);
    }
  }

  // ==========================================
  // LOADING SCREEN
  // ==========================================

  if (checking) {
    return (
      <main className="flex min-h-screen items-center justify-center">

        <Loader2 className="h-8 w-8 animate-spin text-indigo-600" />

      </main>
    );
  }

  // ==========================================
  // LOGIN PAGE
  // ==========================================

  return (
    <main className="flex min-h-screen items-center justify-center p-4">

      <form
        onSubmit={submit}
        noValidate
        className="w-full max-w-sm space-y-4 rounded-3xl border border-slate-200 bg-white p-8 shadow-xl dark:border-slate-800 dark:bg-slate-900"
      >

        {/* HEADER */}

        <div className="text-center">

          <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-600 text-white">

            <ShieldCheck className="h-6 w-6" />

          </div>

          <h1 className="text-xl font-semibold">
            Admin Login
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            Sign in to access your admin dashboard
          </p>

        </div>

        {/* EMAIL */}

        <div className="relative">

          <Mail className="absolute left-3 top-3 h-4 w-4 text-slate-400" />

          <input
            className="input w-full pl-10"
            type="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setError('');
            }}
            placeholder="Admin email"
            autoComplete="username"
            disabled={busy}
            required
          />

        </div>

        {/* PASSWORD */}

        <PasswordInput
          value={password}
          onChange={(value) => {
            setPassword(value);
            setError('');
          }}
          placeholder="Admin password"
          disabled={busy}
        />

        {/* ERROR */}

        {error && (
          <p
            role="alert"
            aria-live="polite"
            className="rounded-lg bg-rose-50 p-3 text-sm text-rose-600 dark:bg-rose-950/30"
          >
            {error}
          </p>
        )}

        {/* LOGIN BUTTON */}

        <button
          type="submit"
          className="btn flex w-full items-center justify-center gap-2"
          disabled={busy}
        >

          {busy ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Logging in...
            </>
          ) : (
            'Login'
          )}

        </button>

      </form>

    </main>
  );
}
