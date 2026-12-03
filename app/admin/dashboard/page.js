'use client';
import { motion } from 'framer-motion';
import { Users, LogIn, CheckCircle2, XCircle, UserCheck, CalendarDays, Activity, TrendingUp, TrendingDown } from 'lucide-react';
import useFetch from '@/hooks/useFetch';
import { Card, Skeleton, ErrorBox } from '@/components/ui';
import { ChartCard, Lines } from '@/components/charts/Charts';

export default function Overview() {
  const o = useFetch('/admin/dashboard/overview');
  const daily = useFetch('/admin/analytics/daily', { range: '7d' });
  const d = o.data;
  const cards = d && [
    ['Total Visitors', d.totalVisitors, Users], ['Total Login Attempts', d.totalAttempts, LogIn], ['Successful Logins', d.success, CheckCircle2],
    ['Failed Logins', d.failed, XCircle], ['Unique Visitors', d.uniqueVisitors, UserCheck], ["Today's Attempts", d.today, CalendarDays, d.today - d.yesterday], ['Active Sessions', d.activeSessions, Activity],
  ];
  return (
    <>
      <h1 className="text-2xl font-semibold">Overview</h1>
      {o.error && <ErrorBox msg={o.error} onRetry={o.reload} />}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {o.loading ? Array.from({ length: 7 }).map((_, i) => <Skeleton key={i} />) :
          cards?.map(([label, val, Icon, delta], i) => (
            <motion.div key={label} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
              <Card>
                <div className="flex items-center justify-between"><span className="text-sm text-slate-500">{label}</span><Icon className="h-5 w-5 text-indigo-500" /></div>
                <div className="mt-2 text-3xl font-semibold">{val}</div>
                {delta !== undefined && <div className={`mt-1 flex items-center gap-1 text-xs ${delta >= 0 ? 'text-emerald-600' : 'text-rose-600'}`}>{delta >= 0 ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}{delta >= 0 ? '+' : ''}{delta} vs yesterday</div>}
              </Card>
            </motion.div>
          ))}
      </div>
      <ChartCard title="Login activity — last 7 days" state={daily}>
        <Lines data={daily.data} lines={[['total', 'Total'], ['success', 'Successful'], ['failed', 'Failed']]} />
      </ChartCard>
    </>
  );
}
