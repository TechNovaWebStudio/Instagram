export const Card = ({ className = '', children }) => (
  <div className={`rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 ${className}`}>{children}</div>
);
export const Skeleton = ({ className = 'h-24' }) => <div className={`animate-pulse rounded-xl bg-slate-200 dark:bg-slate-800 ${className}`} />;
export const ErrorBox = ({ msg, onRetry }) => (
  <div className="rounded-xl border border-rose-300 bg-rose-50 p-4 text-sm text-rose-700 dark:border-rose-900 dark:bg-rose-950 dark:text-rose-300">
    {msg} {onRetry && <button onClick={onRetry} className="ml-2 underline">Retry</button>}
  </div>
);
export const Badge = ({ status }) => (
  <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${status === 'success' ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300' : 'bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-300'}`}>{status}</span>
);
