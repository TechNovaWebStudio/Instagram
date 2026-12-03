'use client';
import { useState, useMemo } from 'react';
import useFetch from '@/hooks/useFetch';
import RangePicker, { rangeParams } from '@/components/admin/RangePicker';
import { ChartCard, Lines, Donut, Bars } from '@/components/charts/Charts';

export default function Analytics() {
  const [r, setR] = useState({ range: '7d', from: '', to: '' });
  const p = rangeParams(r);
  const daily = useFetch('/admin/analytics/daily', p), devices = useFetch('/admin/analytics/devices', p), browsers = useFetch('/admin/analytics/browsers', p);
  const weekly = useFetch('/admin/analytics/weekly'), monthly = useFetch('/admin/analytics/monthly');
  const status = useMemo(() => {
    if (!daily.data) return { ...daily, data: null };
    const s = daily.data.reduce((a, d) => ({ success: a.success + d.success, failed: a.failed + d.failed }), { success: 0, failed: 0 });
    const data = [{ _id: 'Successful', count: s.success }, { _id: 'Failed', count: s.failed }].filter((x) => x.count > 0);
    return { ...daily, data };
  }, [daily]);
  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-2"><h1 className="text-2xl font-semibold">Analytics</h1><RangePicker value={r} onChange={setR} /></div>
      <div className="grid gap-4 lg:grid-cols-2">
        <div className="lg:col-span-2"><ChartCard title="Login activity overview" state={daily}><Lines data={daily.data} lines={[['total', 'Total'], ['success', 'Successful'], ['failed', 'Failed']]} /></ChartCard></div>
        <ChartCard title="Devices" state={devices}><Donut data={devices.data} /></ChartCard>
        <ChartCard title="Browsers" state={browsers}><Bars data={browsers.data} dataKey="count" /></ChartCard>
        <ChartCard title="Login status" state={status}><Donut data={status.data} /></ChartCard>
        <ChartCard title="Weekly activity (last 7 days)" state={weekly}><Bars data={weekly.data} /></ChartCard>
        <div className="lg:col-span-2"><ChartCard title="Monthly activity" state={monthly}><Lines data={monthly.data} lines={[['total', 'Logins']]} /></ChartCard></div>
      </div>
    </>
  );
}
