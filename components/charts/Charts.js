'use client';
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid, Legend, PieChart, Pie, Cell, BarChart, Bar } from 'recharts';
import { Card, Skeleton, ErrorBox } from '@/components/ui';
const COLORS = ['#6366f1', '#22c55e', '#f59e0b', '#ef4444', '#06b6d4', '#a855f7'];
export function ChartCard({ title, state, children }) {
  const { loading, error, data } = state;
  return (
    <Card>
      <h3 className="mb-3 text-sm font-medium text-slate-500">{title}</h3>
      {loading ? <Skeleton className="h-64" /> : error ? <ErrorBox msg={error} onRetry={state.reload} /> :
        !data || data.length === 0 ? <div className="flex h-64 items-center justify-center text-sm text-slate-400">No data for this period</div> :
        <div className="h-64 w-full">{children}</div>}
    </Card>
  );
}
const axis = { stroke: '#94a3b8', fontSize: 12 };
export const Lines = ({ data, lines }) => (
  <ResponsiveContainer><LineChart data={data}><CartesianGrid strokeDasharray="3 3" stroke="#94a3b833" /><XAxis dataKey="_id" {...axis} /><YAxis allowDecimals={false} {...axis} /><Tooltip /><Legend />
    {lines.map(([k, name], i) => <Line key={k} type="monotone" dataKey={k} name={name} stroke={COLORS[i]} strokeWidth={2} dot={false} />)}</LineChart></ResponsiveContainer>
);
export const Donut = ({ data, nameKey = '_id', valueKey = 'count' }) => (
  <ResponsiveContainer><PieChart><Pie data={data} dataKey={valueKey} nameKey={nameKey} innerRadius={55} outerRadius={85} paddingAngle={3}>
    {data.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}</Pie><Tooltip /><Legend /></PieChart></ResponsiveContainer>
);
export const Bars = ({ data, dataKey = 'total', xKey = '_id' }) => (
  <ResponsiveContainer><BarChart data={data}><CartesianGrid strokeDasharray="3 3" stroke="#94a3b833" /><XAxis dataKey={xKey} {...axis} /><YAxis allowDecimals={false} {...axis} /><Tooltip /><Bar dataKey={dataKey} fill="#6366f1" radius={[6, 6, 0, 0]} /></BarChart></ResponsiveContainer>
);
