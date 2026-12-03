'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { CheckCircle2, LogOut, Home } from 'lucide-react';
import api from '@/services/api';

export default function Welcome() {
  const router = useRouter();
  const [who, setWho] = useState(null);
  useEffect(() => { api.get('/visitor/welcome').then((r) => setWho(r.data.identifier)).catch(() => router.replace('/')); }, [router]);
  async function logout() { try { await api.post('/visitor/logout-event'); } catch {} router.push('/'); }
  if (!who) return <main className="flex min-h-screen items-center justify-center text-slate-500">Loading…</main>;
  return (
    <main className="flex min-h-screen items-center justify-center bg-gradient-to-br from-emerald-50 via-white to-indigo-50 p-4 dark:from-slate-950 dark:via-slate-900 dark:to-emerald-950">
      <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-xl dark:border-slate-800 dark:bg-slate-900">
        <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', delay: 0.2 }} className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 dark:bg-emerald-950"><CheckCircle2 className="h-9 w-9" /></motion.div>
        <h1 className="text-2xl font-semibold">Welcome Back!</h1>
        <p className="mt-1 break-all text-slate-500">{who}</p>
        <p className="mt-2 text-sm text-slate-500">Your login was successful.</p>
        <div className="mt-6 flex gap-3">
          <button onClick={() => router.push('/')} className="btn-ghost flex-1"><Home className="h-4 w-4" /> Home</button>
          <button onClick={logout} className="btn flex-1"><LogOut className="h-4 w-4" /> Logout</button>
        </div>
      </motion.div>
    </main>
  );
}
