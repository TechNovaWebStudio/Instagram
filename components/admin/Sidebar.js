'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, Users, BarChart3, FileText, Settings, UserCircle, LogOut, ChevronLeft, X } from 'lucide-react';
const items = [
  ['/admin/dashboard', 'Overview', LayoutDashboard], ['/admin/dashboard/activities', 'Visitor Activities', Users],
  ['/admin/dashboard/analytics', 'Analytics', BarChart3], ['/admin/dashboard/reports', 'Reports', FileText],
  ['/admin/dashboard/settings', 'Settings', Settings], ['/admin/dashboard/profile', 'Admin Profile', UserCircle],
];
export default function Sidebar({ collapsed, setCollapsed, open, setOpen, onLogout }) {
  const path = usePathname();
  const active = (h) => (h === '/admin/dashboard' ? path === h : path.startsWith(h));
  const row = 'flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition';
  return (
    <>
      {open && <div className="fixed inset-0 z-30 bg-black/40 md:hidden" onClick={() => setOpen(false)} />}
      <aside className={`fixed inset-y-0 left-0 z-40 flex flex-col border-r border-slate-200 bg-white p-3 transition-all dark:border-slate-800 dark:bg-slate-900 md:static ${open ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0 ${collapsed ? 'md:w-[72px]' : 'md:w-60'} w-64`}>
        <div className="mb-4 flex items-center justify-between px-2">
          {!collapsed && <span className="font-semibold">Visitor Monitor</span>}
          <button className="hidden md:block" onClick={() => setCollapsed(!collapsed)} aria-label="Collapse sidebar"><ChevronLeft className={`h-5 w-5 transition ${collapsed ? 'rotate-180' : ''}`} /></button>
          <button className="md:hidden" onClick={() => setOpen(false)} aria-label="Close menu"><X className="h-5 w-5" /></button>
        </div>
        <nav className="flex-1 space-y-1">
          {items.map(([href, label, Icon]) => (
            <Link key={href} href={href} onClick={() => setOpen(false)} title={label}
              className={`${row} ${active(href) ? 'bg-indigo-600 text-white' : 'hover:bg-slate-100 dark:hover:bg-slate-800'}`}>
              <Icon className="h-5 w-5 shrink-0" />{!collapsed && label}
            </Link>
          ))}
        </nav>
        <button onClick={onLogout} className={`${row} hover:bg-rose-50 hover:text-rose-600 dark:hover:bg-rose-950`}><LogOut className="h-5 w-5 shrink-0" />{!collapsed && 'Logout'}</button>
      </aside>
    </>
  );
}
