'use client';
import { useState } from 'react';
import { Download } from 'lucide-react';
import api, { errMsg } from '@/services/api';
import useFetch from '@/hooks/useFetch';
import RangePicker, { rangeParams } from '@/components/admin/RangePicker';
import { Card, Skeleton, ErrorBox } from '@/components/ui';
import { useToast } from '@/components/ui/Toast';

export default function Reports() {
  const [r, setR] = useState({ range: '30d', from: '', to: '' });
  const [toast, show] = useToast();
  const p = rangeParams(r);
  const { data, loading, error, reload } = useFetch('/admin/analytics/daily', p);
  const t = (data || []).reduce((a, d) => ({ total: a.total + d.total, success: a.success + d.success, failed: a.failed + d.failed }), { total: 0, success: 0, failed: 0 });
  async function exportCsv() {
    try {
      const params = p.range ? {} : p; // activities export filters by from/to
      const res = await api.get('/admin/activities/export', { params, responseType: 'blob' });
      const a = document.createElement('a'); a.href = URL.createObjectURL(res.data); a.download = 'activity-report.csv'; a.click(); URL.revokeObjectURL(a.href);
    } catch (e) { show(errMsg(e), 'err'); }
  }
  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-2"><h1 className="text-2xl font-semibold">Reports</h1><RangePicker value={r} onChange={setR} /></div>
      {error && <ErrorBox msg={error} onRetry={reload} />}
      {loading ? <Skeleton className="h-32" /> : (
        <div className="grid gap-4 sm:grid-cols-3">{[['Total attempts', t.total], ['Successful', t.success], ['Failed', t.failed]].map(([k, v]) => <Card key={k}><div className="text-sm text-slate-500">{k}</div><div className="mt-1 text-3xl font-semibold">{v}</div></Card>)}</div>
      )}
      <Card>
        <h2 className="font-medium">Export activity data</h2>
        <p className="mb-3 text-sm text-slate-500">Downloads visitor identifiers and permitted metadata as CSV. Passwords are never collected. For preset ranges, the export contains all records; use a custom range to limit dates.</p>
        <button className="btn" onClick={exportCsv}><Download className="h-4 w-4" /> Export CSV</button>
      </Card>
      {toast}
    </>
  );
}
