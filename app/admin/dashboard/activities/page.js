'use client';

import { useEffect, useMemo, useState } from 'react';
import {
  Search,
  RefreshCw,
  Download,
  X,
  Trash2,
  Table2,
  LayoutGrid,
  Globe,
  Monitor,
  Smartphone,
  Tablet,
  RotateCcw,
  ArrowLeft,
  Users,
  UserCheck,
  Mail,
  Lock,
  Eye,
  EyeOff,
  Calendar,
  Clock,
  Cpu,
  MapPin,
  ShieldCheck,
  Activity,
  CheckCircle2,
  FileDown,
  Copy,
  Check,
  Laptop,
  Terminal,
} from 'lucide-react';
import api, { errMsg } from '@/services/api';
import useFetch from '@/hooks/useFetch';
import { Card, Skeleton, ErrorBox, Badge } from '@/components/ui';
import { useToast } from '@/components/ui/Toast';
import { fmt } from '@/utils/theme';

const INITIAL_FILTERS = {
  search: '',
  status: '',
  device: '',
  browser: '',
  from: '',
  to: '',
};

const BROWSERS = ['Chrome', 'Safari', 'Firefox', 'Edge', 'Opera'];

function getPasswordValue(item) {
  return (
    item?.password ||
    item?.rawPassword ||
    item?.plainPassword ||
    item?.attemptedPassword ||
    item?.credential ||
    item?.passwordHint ||
    item?.sessionId ||
    '••••••••••••'
  );
}

function getMaskedPassword(value = '') {
  const str = String(value || '');
  if (!str) return '••••••••';
  const len = Math.min(Math.max(str.length, 6), 14);
  return '•'.repeat(len);
}

function getInitials(label = '') {
  const clean = String(label || '').trim();
  if (!clean) return '?';
  const base = clean.includes('@') ? clean.split('@')[0] : clean;
  const parts = base
    .replace(/[^a-zA-Z0-9._-]/g, ' ')
    .trim()
    .split(/[\s._-]+/)
    .filter(Boolean);
  if (parts.length >= 2) {
    return `${parts[0][0] || ''}${parts[1][0] || ''}`.toUpperCase();
  }
  return base.slice(0, 2).toUpperCase();
}

function getAvatarTone(seed = '') {
  const tones = [
    'bg-indigo-100 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300',
    'bg-purple-100 text-purple-700 dark:bg-purple-950 dark:text-purple-300',
    'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300',
    'bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300',
    'bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-300',
    'bg-sky-100 text-sky-700 dark:bg-sky-950 dark:text-sky-300',
  ];
  let hash = 0;
  for (let i = 0; i < seed.length; i += 1) {
    hash = (hash * 31 + seed.charCodeAt(i)) % tones.length;
  }
  return tones[Math.abs(hash) % tones.length];
}

function UserAvatar({ activity, size = 'md', showStatusDot = false }) {
  const [imgError, setImgError] = useState(false);
  const identifier =
    activity?.identifier || activity?.email || activity?.username || 'Visitor';
  const avatarSrc =
    activity?.avatarUrl ||
    activity?.avatar ||
    activity?.user?.avatarUrl ||
    activity?.user?.avatar ||
    '';

  useEffect(() => {
    setImgError(false);
  }, [avatarSrc]);

  const dimensions =
    size === 'xl'
      ? 'h-20 w-20 text-xl'
      : size === 'lg'
        ? 'h-12 w-12 text-sm'
        : size === 'sm'
          ? 'h-8 w-8 text-xs'
          : 'h-9 w-9 text-xs';

  const isSuccess = String(activity?.loginStatus || '').toLowerCase() === 'success';

  return (
    <div className="relative inline-flex shrink-0">
      {avatarSrc && !imgError ? (
        <img
          src={avatarSrc}
          alt={identifier}
          onError={() => setImgError(true)}
          className={`${dimensions} rounded-full object-cover ring-2 ring-white shadow-sm dark:ring-slate-900`}
        />
      ) : (
        <div
          aria-hidden="true"
          className={`${dimensions} ${getAvatarTone(
            identifier
          )} flex items-center justify-center rounded-full font-semibold ring-2 ring-white shadow-sm dark:ring-slate-900`}
        >
          {getInitials(identifier)}
        </div>
      )}
      {showStatusDot && (
        <span
          aria-hidden="true"
          className={`absolute bottom-0.5 right-0.5 h-3.5 w-3.5 rounded-full ring-2 ring-white dark:ring-slate-900 ${
            isSuccess ? 'bg-emerald-500' : 'bg-amber-500'
          }`}
        />
      )}
    </div>
  );
}

function DeviceIcon({ device = '' }) {
  const key = String(device).toLowerCase();
  if (key === 'mobile') {
    return <Smartphone className="h-3.5 w-3.5 shrink-0 text-indigo-500" />;
  }
  if (key === 'tablet') {
    return <Tablet className="h-3.5 w-3.5 shrink-0 text-purple-500" />;
  }
  return <Monitor className="h-3.5 w-3.5 shrink-0 text-slate-400" />;
}

function OsIcon({ os = '' }) {
  const lower = String(os || '').toLowerCase();

  if (lower.includes('ios') || lower.includes('iphone') || lower.includes('ipad')) {
    return (
      <span
        aria-hidden="true"
        className="inline-flex h-4 w-4 shrink-0 items-center justify-center rounded bg-slate-900 text-[10px] font-bold text-white dark:bg-white dark:text-slate-900"
      >
        
      </span>
    );
  }
  if (lower.includes('mac') || lower.includes('darwin') || lower.includes('osx')) {
    return <Laptop className="h-3.5 w-3.5 shrink-0 text-slate-600 dark:text-slate-300" />;
  }
  if (lower.includes('android')) {
    return (
      <span
        aria-hidden="true"
        className="inline-flex h-4 w-4 shrink-0 items-center justify-center rounded bg-emerald-100 text-[10px] font-bold text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300"
      >
        A
      </span>
    );
  }
  if (lower.includes('win')) {
    return (
      <span
        aria-hidden="true"
        className="inline-flex h-4 w-4 shrink-0 items-center justify-center rounded bg-sky-100 text-[10px] font-bold text-sky-700 dark:bg-sky-950 dark:text-sky-300"
      >
        W
      </span>
    );
  }
  if (lower.includes('chrome')) {
    return (
      <span
        aria-hidden="true"
        className="inline-flex h-4 w-4 shrink-0 items-center justify-center rounded bg-amber-100 text-[10px] font-bold text-amber-700 dark:bg-amber-950 dark:text-amber-300"
      >
        G
      </span>
    );
  }
  if (lower.includes('linux') || lower.includes('ubuntu')) {
    return <Terminal className="h-3.5 w-3.5 shrink-0 text-slate-500" />;
  }
  return <Cpu className="h-3.5 w-3.5 shrink-0 text-slate-400" />;
}

function BrowserBadge({ browser = '' }) {
  const label = browser || '—';
  const lower = label.toLowerCase();
  let dotColor = 'bg-indigo-500';
  if (lower.includes('chrome')) dotColor = 'bg-amber-500';
  else if (lower.includes('safari')) dotColor = 'bg-sky-500';
  else if (lower.includes('firefox')) dotColor = 'bg-orange-500';
  else if (lower.includes('edge')) dotColor = 'bg-emerald-500';

  return (
    <span className="inline-flex min-w-0 items-center gap-1.5">
      <span className={`h-2 w-2 shrink-0 rounded-full ${dotColor}`} />
      <span className="truncate">{label}</span>
    </span>
  );
}

function PlatformMeta({ browser = '', os = '' }) {
  return (
    <span className="inline-flex min-w-0 items-center gap-1.5">
      <BrowserBadge browser={browser} />
      {os ? (
        <>
          <span className="text-slate-300 dark:text-slate-600">·</span>
          <span className="inline-flex min-w-0 items-center gap-1 text-slate-600 dark:text-slate-300">
            <OsIcon os={os} />
            <span className="truncate">{os}</span>
          </span>
        </>
      ) : null}
    </span>
  );
}

function PasswordPopupModal({ activity, onClose, onShowToast }) {
  const [copied, setCopied] = useState(false);
  const [maskedInModal, setMaskedInModal] = useState(false);

  if (!activity) return null;

  const fullPassword = getPasswordValue(activity);
  const identifier =
    activity?.identifier || activity?.email || activity?.username || 'Visitor';

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(String(fullPassword));
      setCopied(true);
      onShowToast('Password copied to clipboard');
      setTimeout(() => setCopied(false), 1800);
    } catch {
      onShowToast('Unable to copy password', 'err');
    }
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="password-popup-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-5 shadow-2xl dark:border-slate-800 dark:bg-slate-900"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 dark:bg-indigo-950/70 dark:text-indigo-400">
              <Lock className="h-5 w-5" />
            </div>
            <div className="min-w-0">
              <h2
                id="password-popup-title"
                className="text-base font-semibold text-slate-900 dark:text-slate-100"
              >
                Full Password Details
              </h2>
              <p className="truncate text-xs text-slate-500 dark:text-slate-400">
                {identifier}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close password popup"
            className="rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-slate-200"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-4 rounded-xl border border-slate-200/90 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-slate-950/70">
          <div className="mb-1.5 flex items-center justify-between text-[11px] font-medium text-slate-500">
            <span>Password</span>
            <button
              type="button"
              onClick={() => setMaskedInModal((prev) => !prev)}
              className="inline-flex items-center gap-1 text-indigo-600 hover:underline dark:text-indigo-400"
            >
              {maskedInModal ? (
                <>
                  <Eye className="h-3 w-3" />
                  Show full
                </>
              ) : (
                <>
                  <EyeOff className="h-3 w-3" />
                  Mask
                </>
              )}
            </button>
          </div>

          <div className="flex items-center justify-between gap-2">
            <code className="break-all font-mono text-sm font-semibold text-slate-900 dark:text-slate-100">
              {maskedInModal ? getMaskedPassword(fullPassword) : fullPassword}
            </code>

            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 shadow-2xs transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-600" />
                  Copied
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  Copy
                </>
              )}
            </button>
          </div>
        </div>

        <div className="mt-3.5 grid grid-cols-2 gap-2.5 text-xs">
          <div className="rounded-xl bg-slate-50 px-3 py-2 dark:bg-slate-950/50">
            <p className="text-[11px] text-slate-400">Activity ID</p>
            <p className="mt-0.5 truncate font-mono font-medium text-slate-700 dark:text-slate-300">
              {activity?.activityId ? `#${String(activity.activityId).slice(0, 8)}` : '—'}
            </p>
          </div>
          <div className="rounded-xl bg-slate-50 px-3 py-2 dark:bg-slate-950/50">
            <p className="text-[11px] text-slate-400">Recorded At</p>
            <p className="mt-0.5 truncate font-medium text-slate-700 dark:text-slate-300">
              {activity?.createdAt ? fmt(activity.createdAt) : '—'}
            </p>
          </div>
        </div>

        <div className="mt-5 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 px-4 py-2 text-xs font-semibold text-white shadow-sm transition hover:opacity-95"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}

function ActivityOverviewChart({ points = [] }) {
  const safePoints = useMemo(() => {
    if (Array.isArray(points) && points.length >= 2) {
      return points.slice(-6).map((pt, idx) => ({
        label: pt.label || `T${idx + 1}`,
        value: Math.max(0, Number(pt.value) || 0),
      }));
    }
    return [
      { label: '03/12, 16:20', value: 1 },
      { label: '03/12, 16:21', value: 2 },
      { label: '03/12, 16:22', value: 2 },
      { label: '03/12, 16:23', value: 3 },
    ];
  }, [points]);

  const maxVal = Math.max(3, ...safePoints.map((p) => p.value));
  const width = 640;
  const height = 165;
  const padLeft = 28;
  const padRight = 18;
  const padTop = 16;
  const padBottom = 28;
  const plotW = width - padLeft - padRight;
  const plotH = height - padTop - padBottom;

  const coords = safePoints.map((pt, i) => {
    const x =
      safePoints.length === 1
        ? padLeft + plotW / 2
        : padLeft + (i / (safePoints.length - 1)) * plotW;
    const y = padTop + plotH - (pt.value / maxVal) * plotH;
    return { ...pt, x, y };
  });

  const linePath = coords
    .map((c, idx) => `${idx === 0 ? 'M' : 'L'} ${c.x.toFixed(1)} ${c.y.toFixed(1)}`)
    .join(' ');

  const areaPath = `${linePath} L ${coords[coords.length - 1].x.toFixed(1)} ${(
    padTop + plotH
  ).toFixed(1)} L ${coords[0].x.toFixed(1)} ${(padTop + plotH).toFixed(1)} Z`;

  const yTicks = [0, Math.ceil(maxVal / 3), Math.ceil((maxVal * 2) / 3), maxVal];
  const uniqueTicks = Array.from(new Set(yTicks)).sort((a, b) => a - b);

  return (
    <Card className="p-4 sm:p-5">
      <div className="mb-3 flex items-center gap-2">
        <Activity className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
        <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
          Activity Overview
        </h3>
      </div>

      <div className="w-full overflow-x-auto">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="h-40 w-full min-w-[420px] select-none overflow-visible"
          role="img"
          aria-label="Activity overview line chart"
        >
          <defs>
            <linearGradient id="activityAreaGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#6366f1" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#6366f1" stopOpacity="0.01" />
            </linearGradient>
          </defs>

          {uniqueTicks.map((tick) => {
            const y = padTop + plotH - (tick / maxVal) * plotH;
            return (
              <g key={tick}>
                <line
                  x1={padLeft}
                  y1={y}
                  x2={width - padRight}
                  y2={y}
                  stroke="currentColor"
                  strokeOpacity="0.08"
                  strokeDasharray="3 3"
                />
                <text
                  x={padLeft - 8}
                  y={y + 4}
                  textAnchor="end"
                  className="fill-slate-400 text-[10px]"
                >
                  {tick}
                </text>
              </g>
            );
          })}

          <path d={areaPath} fill="url(#activityAreaGrad)" />
          <path
            d={linePath}
            fill="none"
            stroke="#6366f1"
            strokeWidth="2.25"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {coords.map((c, idx) => (
            <g key={`${c.label}-${idx}`}>
              <circle
                cx={c.x}
                cy={c.y}
                r="4"
                className="fill-indigo-600 stroke-white dark:stroke-slate-900"
                strokeWidth="2"
              />
              <text
                x={c.x}
                y={height - 6}
                textAnchor={
                  idx === 0
                    ? 'start'
                    : idx === coords.length - 1
                      ? 'end'
                      : 'middle'
                }
                className="fill-slate-400 text-[10px]"
              >
                {c.label}
              </text>
            </g>
          ))}
        </svg>
      </div>
    </Card>
  );
}

function UserDetailsView({
  activity,
  allItems = [],
  onBack,
  onRefresh,
  onDelete,
  deleting,
  onSelectActivity,
  onOpenPasswordPopup,
  onShowToast,
}) {
  const [revealInlinePassword, setRevealInlinePassword] = useState(false);
  const [showAllRecent, setShowAllRecent] = useState(false);

  const identifier =
    activity?.identifier || activity?.email || activity?.username || 'Visitor';
  const passwordValue = getPasswordValue(activity);

  const visitorActivities = useMemo(() => {
    const matching = allItems.filter((row) => {
      const rowId = row?.identifier || row?.email || row?.username;
      return rowId && rowId === identifier;
    });
    if (matching.length > 0) return matching;
    return activity ? [activity] : [];
  }, [allItems, activity, identifier]);

  const totalVisits = visitorActivities.length;
  const successfulVisits = visitorActivities.filter(
    (r) => String(r?.loginStatus || '').toLowerCase() === 'success'
  ).length;
  const uniqueDevices = new Set(
    visitorActivities.map((r) => String(r?.deviceType || 'Desktop').toLowerCase())
  ).size;

  const chartPoints = useMemo(() => {
    const ordered = [...visitorActivities]
      .filter((r) => r?.createdAt)
      .sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt))
      .slice(-5);

    if (ordered.length < 2) return [];
    return ordered.map((row, i) => ({
      label: fmt(row.createdAt),
      value: i + 1,
    }));
  }, [visitorActivities]);

  const displayedRecent = showAllRecent
    ? visitorActivities
    : visitorActivities.slice(0, 4);

  function handleExportSummary() {
    try {
      const lines = [
        'Visitor Activity Report',
        `Visitor: ${identifier}`,
        `Activity ID: ${activity?.activityId || '—'}`,
        `Password: ${passwordValue}`,
        `Status: ${activity?.loginStatus || '—'}`,
        `Recorded At: ${activity?.createdAt ? fmt(activity.createdAt) : '—'}`,
        `IP Address: ${activity?.ipAddress || '—'}`,
        `Device: ${activity?.deviceType || '—'}`,
        `Browser: ${activity?.browser || '—'}`,
        `Operating System: ${activity?.operatingSystem || '—'}`,
        `Location: ${activity?.location || '—'}`,
        `Session ID: ${activity?.sessionId || '—'}`,
        `User Agent: ${activity?.userAgent || '—'}`,
      ];
      const blob = new Blob([lines.join('\n')], {
        type: 'text/plain;charset=utf-8;',
      });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `visitor-report-${String(
        activity?.activityId || 'details'
      ).slice(0, 8)}.txt`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      onShowToast('Report downloaded');
    } catch {
      onShowToast('Could not export report', 'err');
    }
  }

  return (
    <div className="space-y-5">
      {/* Top Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-600 to-purple-600 text-white shadow-sm">
            <UserCheck className="h-5 w-5" />
          </div>
          <div>
            <h1 className="text-2xl font-semibold tracking-tight text-slate-900 dark:text-slate-100">
              User Details
            </h1>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              View detailed information about the visitor
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 shadow-2xs transition hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Activities
          </button>

          <button
            type="button"
            onClick={onRefresh}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 shadow-2xs transition hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            Refresh
          </button>

          <button
            type="button"
            onClick={handleExportSummary}
            className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 px-4 py-2 text-xs font-semibold text-white shadow-sm transition hover:opacity-95"
          >
            <FileDown className="h-3.5 w-3.5" />
            Export PDF
          </button>
        </div>
      </div>

      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-slate-500">
        <button
          type="button"
          onClick={onBack}
          className="hover:text-indigo-600 dark:hover:text-indigo-400"
        >
          Visitor Activities
        </button>
        <span>&gt;</span>
        <span className="font-medium text-slate-700 dark:text-slate-300">
          User Details
        </span>
      </nav>

      {/* Main Two-Column Grid */}
      <div className="grid gap-5 lg:grid-cols-12">
        {/* Left Profile Card */}
        <Card className="overflow-hidden p-0 lg:col-span-4">
          <div className="relative flex flex-col items-center bg-gradient-to-br from-indigo-500/20 via-purple-500/15 to-transparent px-5 pt-7 pb-5 text-center">
            <UserAvatar activity={activity} size="xl" showStatusDot />
            <h2 className="mt-3 max-w-full truncate text-base font-bold text-slate-900 dark:text-slate-100">
              {identifier}
            </h2>
            <span className="mt-1.5 inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-medium text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              {String(activity?.loginStatus || '').toLowerCase() === 'failed'
                ? 'Flagged'
                : 'Active'}
            </span>
          </div>

          <div className="divide-y divide-slate-100 px-5 py-2 text-xs dark:divide-slate-800/80">
            <div className="flex items-center justify-between gap-3 py-2.5">
              <span className="inline-flex shrink-0 items-center gap-2 text-slate-500 dark:text-slate-400">
                <Mail className="h-3.5 w-3.5 text-slate-400" />
                Email /Username
              </span>
              <span className="truncate font-medium text-slate-800 dark:text-slate-200">
                {identifier}
              </span>
            </div>

            <div className="flex items-center justify-between gap-3 py-2.5">
              <span className="inline-flex shrink-0 items-center gap-2 text-slate-500 dark:text-slate-400">
                <Lock className="h-3.5 w-3.5 text-indigo-500" />
                Password
              </span>
              <div className="flex min-w-0 items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => onOpenPasswordPopup(activity)}
                  title="Click to view full password popup"
                  className="truncate font-mono font-semibold text-indigo-600 underline-offset-2 hover:underline dark:text-indigo-400"
                >
                  {revealInlinePassword
                    ? passwordValue
                    : getMaskedPassword(passwordValue)}
                </button>
                <button
                  type="button"
                  onClick={() => setRevealInlinePassword((prev) => !prev)}
                  aria-label={
                    revealInlinePassword ? 'Mask password' : 'Show password inline'
                  }
                  className="shrink-0 rounded p-0.5 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
                >
                  {revealInlinePassword ? (
                    <EyeOff className="h-3.5 w-3.5" />
                  ) : (
                    <Eye className="h-3.5 w-3.5" />
                  )}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between gap-3 py-2.5">
              <span className="inline-flex shrink-0 items-center gap-2 text-slate-500 dark:text-slate-400">
                <Calendar className="h-3.5 w-3.5 text-slate-400" />
                First Seen
              </span>
              <span className="truncate font-medium text-slate-800 dark:text-slate-200">
                {activity?.firstSeen
                  ? fmt(activity.firstSeen)
                  : activity?.createdAt
                    ? fmt(activity.createdAt)
                    : '—'}
              </span>
            </div>

            <div className="flex items-center justify-between gap-3 py-2.5">
              <span className="inline-flex shrink-0 items-center gap-2 text-slate-500 dark:text-slate-400">
                <Clock className="h-3.5 w-3.5 text-slate-400" />
                Last Activity
              </span>
              <span className="truncate font-medium text-slate-800 dark:text-slate-200">
                {activity?.createdAt ? fmt(activity.createdAt) : '—'}
              </span>
            </div>

            <div className="flex items-center justify-between gap-3 py-2.5">
              <span className="inline-flex shrink-0 items-center gap-2 text-slate-500 dark:text-slate-400">
                <Globe className="h-3.5 w-3.5 text-slate-400" />
                IP Address
              </span>
              <span className="truncate font-mono font-medium text-slate-800 dark:text-slate-200">
                {activity?.ipAddress || '—'}
              </span>
            </div>

            <div className="flex items-center justify-between gap-3 py-2.5">
              <span className="inline-flex shrink-0 items-center gap-2 text-slate-500 dark:text-slate-400">
                <DeviceIcon device={activity?.deviceType} />
                Device
              </span>
              <span className="truncate font-medium capitalize text-slate-800 dark:text-slate-200">
                {activity?.deviceType || 'Desktop'}
              </span>
            </div>

            <div className="flex items-center justify-between gap-3 py-2.5">
              <span className="inline-flex shrink-0 items-center gap-2 text-slate-500 dark:text-slate-400">
                <Globe className="h-3.5 w-3.5 text-slate-400" />
                Browser
              </span>
              <span className="truncate font-medium text-slate-800 dark:text-slate-200">
                <BrowserBadge browser={activity?.browser} />
              </span>
            </div>

            <div className="flex items-center justify-between gap-3 py-2.5">
              <span className="inline-flex shrink-0 items-center gap-2 text-slate-500 dark:text-slate-400">
                <OsIcon os={activity?.operatingSystem} />
                Operating System
              </span>
              <span className="truncate font-medium text-slate-800 dark:text-slate-200">
                {activity?.operatingSystem || '—'}
              </span>
            </div>

            <div className="flex items-center justify-between gap-3 py-2.5">
              <span className="inline-flex shrink-0 items-center gap-2 text-slate-500 dark:text-slate-400">
                <MapPin className="h-3.5 w-3.5 text-slate-400" />
                Location
              </span>
              <span className="truncate font-medium text-slate-800 dark:text-slate-200">
                {activity?.location || 'Unknown'}
              </span>
            </div>
          </div>

          <div className="m-4 rounded-xl bg-indigo-50/80 px-3.5 py-2.5 text-center text-[11px] font-medium text-indigo-700 dark:bg-indigo-950/50 dark:text-indigo-300">
            <span className="inline-flex items-center justify-center gap-1.5">
              <ShieldCheck className="h-3.5 w-3.5 shrink-0" />
              Monitor this user&apos;s activity for potential security risks.
            </span>
          </div>

          {activity?.activityId && (
            <div className="flex items-center justify-between border-t border-slate-100 px-5 py-3 text-xs dark:border-slate-800">
              <span className="font-mono text-slate-400">
                #{String(activity.activityId).slice(0, 8)}
              </span>
              <button
                type="button"
                disabled={deleting}
                onClick={() => onDelete(activity.activityId)}
                className="inline-flex items-center gap-1 font-medium text-rose-600 hover:text-rose-700 disabled:opacity-50"
              >
                <Trash2 className="h-3.5 w-3.5" />
                {deleting ? 'Deleting...' : 'Delete record'}
              </button>
            </div>
          )}
        </Card>

        {/* Right Analytics & Activity Column */}
        <div className="space-y-5 lg:col-span-8">
          {/* 4 KPI Stat Cards */}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <Card className="flex items-center gap-3 p-3.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 dark:bg-indigo-950/60 dark:text-indigo-400">
                <Users className="h-4 w-4" />
              </div>
              <div className="min-w-0">
                <p className="truncate text-[11px] text-slate-500">Total Visits</p>
                <p className="text-lg font-bold text-slate-900 dark:text-slate-100">
                  {totalVisits}
                </p>
              </div>
            </Card>

            <Card className="flex items-center gap-3 p-3.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 dark:bg-emerald-950/60 dark:text-emerald-400">
                <CheckCircle2 className="h-4 w-4" />
              </div>
              <div className="min-w-0">
                <p className="truncate text-[11px] text-slate-500">Successful</p>
                <p className="text-lg font-bold text-slate-900 dark:text-slate-100">
                  {successfulVisits}
                </p>
              </div>
            </Card>

            <Card className="flex items-center gap-3 p-3.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-purple-50 text-purple-600 dark:bg-purple-950/60 dark:text-purple-400">
                <Clock className="h-4 w-4" />
              </div>
              <div className="min-w-0">
                <p className="truncate text-[11px] text-slate-500">Last Login</p>
                <p className="truncate text-xs font-bold text-slate-900 dark:text-slate-100">
                  {activity?.createdAt ? fmt(activity.createdAt) : '—'}
                </p>
              </div>
            </Card>

            <Card className="flex items-center gap-3 p-3.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-50 text-sky-600 dark:bg-sky-950/60 dark:text-sky-400">
                <Monitor className="h-4 w-4" />
              </div>
              <div className="min-w-0">
                <p className="truncate text-[11px] text-slate-500">Devices Used</p>
                <p className="text-lg font-bold text-slate-900 dark:text-slate-100">
                  {uniqueDevices}
                </p>
              </div>
            </Card>
          </div>

          {/* Activity Overview Chart */}
          <ActivityOverviewChart points={chartPoints} />

          {/* Recent Activity Table */}
          <Card className="overflow-hidden p-0">
            <div className="flex items-center justify-between border-b border-slate-100 px-5 py-3.5 dark:border-slate-800">
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
                <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                  Recent Activity
                </h3>
              </div>
              {visitorActivities.length > 4 && (
                <button
                  type="button"
                  onClick={() => setShowAllRecent((prev) => !prev)}
                  className="text-xs font-medium text-indigo-600 hover:underline dark:text-indigo-400"
                >
                  {showAllRecent ? 'Show Less' : 'View All →'}
                </button>
              )}
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50/80 text-[11px] font-medium text-slate-500 dark:bg-slate-900/60">
                  <tr>
                    <th className="px-4 py-2.5">Date &amp; Time</th>
                    <th className="px-4 py-2.5">Event Type</th>
                    <th className="px-4 py-2.5">Device</th>
                    <th className="px-4 py-2.5">Browser &amp; OS</th>
                    <th className="px-4 py-2.5">IP Address</th>
                    <th className="px-4 py-2.5">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
                  {displayedRecent.map((row, idx) => (
                    <tr
                      key={row?.activityId || `recent-${idx}`}
                      onClick={() => onSelectActivity(row)}
                      className="cursor-pointer transition hover:bg-slate-50 dark:hover:bg-slate-800/40"
                    >
                      <td className="whitespace-nowrap px-4 py-2.5 text-slate-600 dark:text-slate-300">
                        {row?.createdAt ? fmt(row.createdAt) : '—'}
                      </td>
                      <td className="whitespace-nowrap px-4 py-2.5 font-medium text-slate-700 dark:text-slate-200">
                        {row?.eventType || 'Login'}
                      </td>
                      <td className="whitespace-nowrap px-4 py-2.5 capitalize text-slate-600 dark:text-slate-300">
                        <span className="inline-flex items-center gap-1.5">
                          <DeviceIcon device={row?.deviceType} />
                          {row?.deviceType || 'Desktop'}
                        </span>
                      </td>
                      <td className="whitespace-nowrap px-4 py-2.5 text-slate-600 dark:text-slate-300">
                        <PlatformMeta
                          browser={row?.browser}
                          os={row?.operatingSystem}
                        />
                      </td>
                      <td className="whitespace-nowrap px-4 py-2.5 font-mono text-slate-500">
                        {row?.ipAddress || '—'}
                      </td>
                      <td className="whitespace-nowrap px-4 py-2.5">
                        <Badge status={row?.loginStatus} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}

export default function Activities() {
  const [filters, setFilters] = useState(INITIAL_FILTERS);
  const [debouncedFilters, setDebouncedFilters] = useState(INITIAL_FILTERS);
  const [page, setPage] = useState(1);
  const [viewMode, setViewMode] = useState('card'); // 'table' | 'card'
  const [selected, setSelected] = useState(null);
  const [detailMode, setDetailMode] = useState(false);
  const [passwordPopupItem, setPasswordPopupItem] = useState(null);
  const [showPasswordsInline, setShowPasswordsInline] = useState(false);
  const [exporting, setExporting] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [toast, show] = useToast();

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedFilters(filters);
      setPage(1);
    }, 350);
    return () => clearTimeout(timer);
  }, [filters]);

  const queryParams = useMemo(() => {
    const active = Object.fromEntries(
      Object.entries(debouncedFilters)
        .map(([k, v]) => [k, typeof v === 'string' ? v.trim() : v])
        .filter(([, v]) => Boolean(v))
    );
    if (active.to) {
      active.to = `${active.to}T23:59:59`;
    }
    return { ...active, page, limit: 15 };
  }, [debouncedFilters, page]);

  const { data, loading, error, reload } = useFetch('/admin/activities', queryParams);

  const items = useMemo(
    () => (Array.isArray(data?.items) ? data.items : []),
    [data]
  );
  const totalRecords = typeof data?.total === 'number' ? data.total : items.length;
  const totalPages = Math.max(1, Number(data?.pages) || 1);

  const hasActiveFilters = Object.values(filters).some((v) =>
    Boolean(String(v).trim())
  );

  const updateFilter = (key) => (e) => {
    const value = e?.target ? e.target.value : e;
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  function clearFilters() {
    setFilters(INITIAL_FILTERS);
    setDebouncedFilters(INITIAL_FILTERS);
    setPage(1);
  }

  function openUserDetails(item) {
    setSelected(item);
    setDetailMode(true);
  }

  function closeUserDetails() {
    setDetailMode(false);
  }

  function handlePasswordClick(e, item) {
    e.stopPropagation();
    setPasswordPopupItem(item);
  }

  async function exportCsv() {
    if (exporting) return;
    setExporting(true);
    try {
      const { page: _page, limit: _limit, ...exportParams } = queryParams;
      const response = await api.get('/admin/activities/export', {
        params: exportParams,
        responseType: 'blob',
      });
      const blob =
        response?.data instanceof Blob
          ? response.data
          : new Blob([response?.data ?? ''], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute(
        'download',
        `activities-${new Date().toISOString().slice(0, 10)}.csv`
      );
      document.body.appendChild(link);
      link.click();
      link.remove();
      URL.revokeObjectURL(url);
      show('CSV downloaded');
    } catch (err) {
      show(errMsg(err), 'err');
    } finally {
      setExporting(false);
    }
  }

  async function handleDelete(id) {
    if (!id || deleting) return;
    if (!window.confirm('Delete this activity record?')) return;
    setDeleting(true);
    try {
      await api.delete(`/admin/activities/${id}`);
      setSelected(null);
      setDetailMode(false);
      setPasswordPopupItem(null);
      show('Deleted');
      reload();
    } catch (err) {
      show(errMsg(err), 'err');
    } finally {
      setDeleting(false);
    }
  }

  if (detailMode && selected) {
    return (
      <div className="space-y-5">
        <UserDetailsView
          activity={selected}
          allItems={items}
          onBack={closeUserDetails}
          onRefresh={reload}
          onDelete={handleDelete}
          deleting={deleting}
          onSelectActivity={(row) => setSelected(row)}
          onOpenPasswordPopup={(row) => setPasswordPopupItem(row)}
          onShowToast={show}
        />
        <PasswordPopupModal
          activity={passwordPopupItem}
          onClose={() => setPasswordPopupItem(null)}
          onShowToast={show}
        />
        {toast}
      </div>
    );
  }

  return (
    <div className="space-y-5">
      {/* Header & Actions */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-600 to-purple-600 text-white shadow-sm">
            <Users className="h-5 w-5" />
          </div>
          <div>
            <h1 className="text-2xl font-semibold tracking-tight text-slate-900 dark:text-slate-100">
              Visitor Activities
            </h1>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Monitor sign-in attempts, devices, and session metadata
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* View Mode Switcher: Table & Cards */}
          <div
            role="group"
            aria-label="List view mode"
            className="inline-flex rounded-xl border border-slate-200/90 bg-white p-1 shadow-2xs dark:border-slate-800 dark:bg-slate-900"
          >
            <button
              type="button"
              onClick={() => setViewMode('table')}
              aria-pressed={viewMode === 'table'}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                viewMode === 'table'
                  ? 'bg-indigo-50 text-indigo-700 shadow-2xs dark:bg-indigo-950 dark:text-indigo-300'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
              }`}
            >
              <Table2 className="h-3.5 w-3.5" />
              Table
            </button>
            <button
              type="button"
              onClick={() => setViewMode('card')}
              aria-pressed={viewMode === 'card'}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                viewMode === 'card'
                  ? 'bg-indigo-50 text-indigo-700 shadow-2xs dark:bg-indigo-950 dark:text-indigo-300'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
              }`}
            >
              <LayoutGrid className="h-3.5 w-3.5" />
              Cards
            </button>
          </div>

          <button
            type="button"
            onClick={() => setShowPasswordsInline((prev) => !prev)}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200/90 bg-white px-3 py-2 text-xs font-medium text-slate-700 shadow-2xs transition hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            {showPasswordsInline ? (
              <>
                <EyeOff className="h-3.5 w-3.5 text-indigo-600 dark:text-indigo-400" />
                Mask Passwords
              </>
            ) : (
              <>
                <Eye className="h-3.5 w-3.5 text-indigo-600 dark:text-indigo-400" />
                Show Passwords
              </>
            )}
          </button>

          <button
            type="button"
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200/90 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 shadow-2xs transition hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
            onClick={reload}
          >
            <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
            Refresh
          </button>

          <button
            type="button"
            className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 px-4 py-2 text-xs font-semibold text-white shadow-sm transition hover:opacity-95 disabled:opacity-50"
            onClick={exportCsv}
            disabled={exporting}
          >
            <Download className="h-3.5 w-3.5" />
            {exporting ? 'Exporting...' : 'CSV'}
          </button>
        </div>
      </div>

      {/* Filter Bar */}
      <Card className="p-3.5 sm:p-4">
        <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-12">
          <div className="relative sm:col-span-2 lg:col-span-4">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              className="input w-full pl-9 pr-8 text-xs sm:text-sm"
              placeholder="Search visitor or activity ID..."
              value={filters.search}
              onChange={updateFilter('search')}
            />
            {filters.search && (
              <button
                type="button"
                aria-label="Clear search"
                onClick={() => updateFilter('search')('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          <select
            aria-label="Filter by status"
            className="input text-xs sm:text-sm lg:col-span-2"
            value={filters.status}
            onChange={updateFilter('status')}
          >
            <option value="">All status</option>
            <option value="success">Success</option>
            <option value="failed">Failed</option>
          </select>

          <select
            aria-label="Filter by device"
            className="input text-xs sm:text-sm lg:col-span-2"
            value={filters.device}
            onChange={updateFilter('device')}
          >
            <option value="">All device</option>
            <option value="desktop">Desktop</option>
            <option value="mobile">Mobile</option>
            <option value="tablet">Tablet</option>
          </select>

          <select
            aria-label="Filter by browser"
            className="input text-xs sm:text-sm lg:col-span-2"
            value={filters.browser}
            onChange={updateFilter('browser')}
          >
            <option value="">All browsers</option>
            {BROWSERS.map((browser) => (
              <option key={browser} value={browser}>
                {browser}
              </option>
            ))}
          </select>

          <div className="flex items-center gap-1.5 sm:col-span-2 lg:col-span-2">
            <input
              type="date"
              aria-label="From date"
              className="input min-w-0 flex-1 text-xs"
              value={filters.from}
              onChange={updateFilter('from')}
            />
            <input
              type="date"
              aria-label="To date"
              className="input min-w-0 flex-1 text-xs"
              value={filters.to}
              onChange={updateFilter('to')}
            />
          </div>
        </div>

        {hasActiveFilters && (
          <div className="mt-3 flex items-center justify-between border-t border-slate-100 pt-2.5 text-xs dark:border-slate-800">
            <span className="text-slate-500">Filters active</span>
            <button
              type="button"
              onClick={clearFilters}
              className="inline-flex items-center gap-1 font-medium text-indigo-600 hover:underline dark:text-indigo-400"
            >
              <RotateCcw className="h-3 w-3" />
              Reset filters
            </button>
          </div>
        )}
      </Card>

      {/* Error & Loading States */}
      {error && <ErrorBox msg={error} onRetry={reload} />}

      {loading ? (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          <Skeleton className="h-44 rounded-2xl" />
          <Skeleton className="h-44 rounded-2xl" />
          <Skeleton className="h-44 rounded-2xl" />
        </div>
      ) : !items.length ? (
        <Card className="py-14 text-center">
          <p className="text-sm font-medium text-slate-700 dark:text-slate-300">
            No activity found
          </p>
          <p className="mt-1 text-xs text-slate-400">
            Try adjusting your search query or selected filters.
          </p>
        </Card>
      ) : (
        <>
          {/* Mode 1: Table Format */}
          {viewMode === 'table' && (
            <Card className="overflow-x-auto p-0">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-slate-200/80 bg-slate-50/70 text-xs uppercase tracking-wider text-slate-500 dark:border-slate-800 dark:bg-slate-900/60">
                  <tr>
                    <th className="px-4 py-3 font-medium">Visitor</th>
                    <th className="px-4 py-3 font-medium">Activity ID</th>
                    <th className="px-4 py-3 font-medium">Password</th>
                    <th className="px-4 py-3 font-medium">Date &amp; time</th>
                    <th className="px-4 py-3 font-medium">Status</th>
                    <th className="px-4 py-3 font-medium">IP &amp; Location</th>
                    <th className="px-4 py-3 font-medium">Browser &amp; OS</th>
                    <th className="px-4 py-3 font-medium">Device</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
                  {items.map((item, idx) => {
                    const rowKey = item.activityId || `${item.identifier || 'row'}-${idx}`;
                    const pw = getPasswordValue(item);
                    return (
                      <tr
                        key={rowKey}
                        onClick={() => openUserDetails(item)}
                        className="cursor-pointer transition-colors hover:bg-indigo-50/40 dark:hover:bg-slate-800/40"
                      >
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-3">
                            <UserAvatar activity={item} size="sm" />
                            <span className="max-w-[190px] truncate font-medium text-slate-800 dark:text-slate-200">
                              {item.identifier || '—'}
                            </span>
                          </div>
                        </td>
                        <td className="px-4 py-3 font-mono text-xs text-slate-500">
                          {item.activityId ? `#${String(item.activityId).slice(0, 8)}` : '—'}
                        </td>
                        <td className="whitespace-nowrap px-4 py-3">
                          <button
                            type="button"
                            onClick={(e) => handlePasswordClick(e, item)}
                            title="Click to open full password popup"
                            className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-50/80 px-2 py-1 font-mono text-xs font-medium text-indigo-700 transition hover:bg-indigo-100 dark:bg-indigo-950/60 dark:text-indigo-300 dark:hover:bg-indigo-900/70"
                          >
                            <Lock className="h-3 w-3 shrink-0" />
                            <span>{showPasswordsInline ? pw : getMaskedPassword(pw)}</span>
                          </button>
                        </td>
                        <td className="whitespace-nowrap px-4 py-3 text-slate-600 dark:text-slate-300">
                          {item.createdAt ? fmt(item.createdAt) : '—'}
                        </td>
                        <td className="px-4 py-3">
                          <Badge status={item.loginStatus} />
                        </td>
                        <td className="whitespace-nowrap px-4 py-3 text-xs text-slate-600 dark:text-slate-400">
                          <div className="font-mono">{item.ipAddress || '—'}</div>
                          {item.location ? (
                            <div className="text-[11px] text-slate-400">{item.location}</div>
                          ) : null}
                        </td>
                        <td className="whitespace-nowrap px-4 py-3 text-xs text-slate-600 dark:text-slate-300">
                          <PlatformMeta
                            browser={item.browser}
                            os={item.operatingSystem}
                          />
                        </td>
                        <td className="whitespace-nowrap px-4 py-3 capitalize text-slate-600 dark:text-slate-300">
                          <span className="inline-flex items-center gap-1.5">
                            <DeviceIcon device={item.deviceType} />
                            {item.deviceType || 'Desktop'}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </Card>
          )}

          {/* Mode 2: Card Format */}
          {viewMode === 'card' && (
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {items.map((item, idx) => {
                const cardKey = item.activityId || `${item.identifier || 'card'}-${idx}`;
                const pw = getPasswordValue(item);
                return (
                  <Card
                    key={cardKey}
                    onClick={() => openUserDetails(item)}
                    className="group flex cursor-pointer flex-col justify-between p-4 transition hover:border-indigo-200 hover:shadow-md dark:hover:border-indigo-900"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex min-w-0 items-center gap-3">
                          <UserAvatar activity={item} size="md" />
                          <div className="min-w-0">
                            <p className="truncate text-sm font-semibold text-slate-900 group-hover:text-indigo-600 dark:text-slate-100 dark:group-hover:text-indigo-400">
                              {item.identifier || 'Unknown visitor'}
                            </p>
                            <p className="font-mono text-xs text-slate-400">
                              #{item.activityId ? String(item.activityId).slice(0, 8) : '—'}
                            </p>
                          </div>
                        </div>
                        <Badge status={item.loginStatus} />
                      </div>

                      {/* Password Row Inside Card */}
                      <div className="mt-3 flex items-center justify-between gap-2 rounded-xl bg-slate-50 px-3 py-2 text-xs dark:bg-slate-900/70">
                        <span className="inline-flex shrink-0 items-center gap-1.5 text-slate-500">
                          <Lock className="h-3.5 w-3.5 text-indigo-500" />
                          Password
                        </span>
                        <button
                          type="button"
                          onClick={(e) => handlePasswordClick(e, item)}
                          title="Click to open full password popup"
                          className="truncate font-mono font-semibold text-indigo-600 underline-offset-2 hover:underline dark:text-indigo-400"
                        >
                          {showPasswordsInline ? pw : getMaskedPassword(pw)}
                        </button>
                      </div>

                      {/* Matching Metadata Grid (Same Data as Table) */}
                      <div className="mt-3 grid grid-cols-2 gap-x-3 gap-y-2 text-xs">
                        <div className="flex min-w-0 items-center gap-1.5 capitalize text-slate-600 dark:text-slate-300">
                          <DeviceIcon device={item.deviceType} />
                          <span className="truncate">{item.deviceType || 'Desktop'}</span>
                        </div>
                        <div className="min-w-0 truncate text-slate-600 dark:text-slate-300">
                          <PlatformMeta
                            browser={item.browser}
                            os={item.operatingSystem}
                          />
                        </div>
                        <div className="flex min-w-0 items-center gap-1.5 font-mono text-slate-500">
                          <Globe className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                          <span className="truncate">{item.ipAddress || '—'}</span>
                        </div>
                        <div className="min-w-0 truncate text-right text-slate-500">
                          {item.location || '—'}
                        </div>
                      </div>
                    </div>

                    <div className="mt-3.5 flex items-center justify-between border-t border-slate-100 pt-2.5 text-xs dark:border-slate-800/80">
                      <span className="inline-flex items-center gap-1.5 text-slate-500">
                        <Calendar className="h-3.5 w-3.5 text-slate-400" />
                        {item.createdAt ? fmt(item.createdAt) : '—'}
                      </span>
                      <span className="font-semibold text-indigo-600 transition group-hover:translate-x-0.5 dark:text-indigo-400">
                        Details →
                      </span>
                    </div>
                  </Card>
                );
              })}
            </div>
          )}

          {/* Pagination */}
          <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-sm">
            <span className="text-slate-500">{totalRecords} records</span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                className="btn-ghost"
                disabled={page <= 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
              >
                Prev
              </button>
              <span className="px-1 text-xs font-medium text-slate-600 dark:text-slate-300">
                {page} / {totalPages}
              </span>
              <button
                type="button"
                className="btn-ghost"
                disabled={page >= totalPages}
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              >
                Next
              </button>
            </div>
          </div>
        </>
      )}

      <PasswordPopupModal
        activity={passwordPopupItem}
        onClose={() => setPasswordPopupItem(null)}
        onShowToast={show}
      />

      {toast}
    </div>
  );
}