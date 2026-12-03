'use client';
const OPTS = [['today', 'Today'], ['7d', 'Last 7 Days'], ['30d', 'Last 30 Days'], ['90d', 'Last 90 Days'], ['custom', 'Custom']];
export function rangeParams(r) {
  return r.range === 'custom' ? { ...(r.from && { from: r.from }), ...(r.to && { to: r.to + 'T23:59:59' }) } : { range: r.range };
}
export default function RangePicker({ value, onChange }) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <select className="input !w-auto" value={value.range} onChange={(e) => onChange({ ...value, range: e.target.value })}>{OPTS.map(([v, l]) => <option key={v} value={v}>{l}</option>)}</select>
      {value.range === 'custom' && <>
        <input type="date" className="input !w-auto" value={value.from} onChange={(e) => onChange({ ...value, from: e.target.value })} />
        <input type="date" className="input !w-auto" value={value.to} onChange={(e) => onChange({ ...value, to: e.target.value })} /></>}
    </div>
  );
}
