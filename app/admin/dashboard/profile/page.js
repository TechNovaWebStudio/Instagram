'use client';
import { useState } from 'react';
import useFetch from '@/hooks/useFetch';
import api, { errMsg } from '@/services/api';
import { Card, Skeleton, ErrorBox } from '@/components/ui';
import PasswordInput from '@/components/ui/PasswordInput';
import { useToast } from '@/components/ui/Toast';
import { fmt } from '@/utils/theme';

export default function Profile() {
  const { data, loading, error, reload } = useFetch('/admin/profile');
  const [cur, setCur] = useState(''), [nw, setNw] = useState('');
  const [toast, show] = useToast();
  async function change(e) {
    e.preventDefault();
    if (nw.length < 10) return show('New password must be at least 10 characters', 'err');
    try { await api.post('/admin/change-password', { currentPassword: cur, newPassword: nw }); setCur(''); setNw(''); show('Password updated'); }
    catch (err) { show(errMsg(err), 'err'); }
  }
  return (
    <>
      <h1 className="text-2xl font-semibold">Admin Profile</h1>
      {error && <ErrorBox msg={error} onRetry={reload} />}
      {loading ? <Skeleton className="h-32" /> : data && (
        <Card><dl className="grid gap-3 text-sm sm:grid-cols-2">{[['Name', data.name], ['Email', data.email], ['Role', data.role], ['Last login', fmt(data.lastLogin)], ['Member since', fmt(data.createdAt)]].map(([k, v]) => <div key={k}><dt className="text-slate-500">{k}</dt><dd className="font-medium">{v}</dd></div>)}</dl></Card>
      )}
      <Card>
        <h2 className="mb-3 font-medium">Change password</h2>
        <form onSubmit={change} className="max-w-sm space-y-3"><PasswordInput value={cur} onChange={setCur} placeholder="Current password" /><PasswordInput value={nw} onChange={setNw} placeholder="New password (10+ characters)" autoComplete="new-password" /><button className="btn">Update password</button></form>
      </Card>
      {toast}
    </>
  );
}
