'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Mail, Loader2, ShieldCheck } from 'lucide-react';
import api, { errMsg } from '@/services/api';
import PasswordInput from '@/components/ui/PasswordInput';

export default function AdminLogin() {
  const router = useRouter();
  const [email, setEmail] = useState(''), [password, setPassword] = useState('');
  const [error, setError] = useState(''), [busy, setBusy] = useState(false);
  useEffect(() => { api.get('/admin/profile').then(() => router.replace('/admin/dashboard')).catch(() => {}); }, [router]);
  async function submit(e) {
    e.preventDefault(); setError('');
    if (!/^\S+@\S+\.\S+$/.test(email)) return setError('Enter a valid admin email.');
    if (!password) return setError('Enter your password.');
    setBusy(true);
    try { await api.post('/admin/login', { email, password }); router.replace('/admin/dashboard'); }
    catch (err) { setError(errMsg(err)); setBusy(false); }
  }
  return (
    <main className="flex min-h-screen items-center justify-center p-4">
      <form onSubmit={submit} noValidate className="w-full max-w-sm space-y-4 rounded-3xl border border-slate-200 bg-white p-8 shadow-xl dark:border-slate-800 dark:bg-slate-900">
        <div className="text-center"><div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-600 text-white"><ShieldCheck /></div><h1 className="text-xl font-semibold">Admin Login</h1></div>
        <div className="relative"><Mail className="absolute left-3 top-3 h-4 w-4 text-slate-400" /><input className="input pl-10" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Admin email" autoComplete="username" /></div>
        <PasswordInput value={password} onChange={setPassword} placeholder="Admin password" />
        {error && <p role="alert" className="text-sm text-rose-600">{error}</p>}
        <button className="btn w-full" disabled={busy}>{busy && <Loader2 className="h-4 w-4 animate-spin" />} Login</button>
      </form>
    </main>
  );
}
