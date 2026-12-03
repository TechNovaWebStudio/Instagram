'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Menu, Moon, Sun } from 'lucide-react';
import api from '@/services/api';
import Sidebar from '@/components/admin/Sidebar';
import { applyTheme } from '@/utils/theme';

export default function DashboardLayout({ children }) {
  const router = useRouter();
  const [admin, setAdmin] = useState(null), [collapsed, setCollapsed] = useState(false), [open, setOpen] = useState(false);
  useEffect(() => {
    (async () => {
      try {
        const [p, s] = await Promise.all([api.get('/admin/profile'), api.get('/admin/settings')]);
        setAdmin(p.data); applyTheme(s.data.appearanceSettings.theme); setCollapsed(!!s.data.appearanceSettings.sidebarCollapsed);
      } catch { router.replace('/admin/login'); }
    })();
  }, [router]);
  async function logout() { try { await api.post('/admin/logout'); } catch {} router.replace('/admin/login'); }
  function toggleTheme() { applyTheme(document.documentElement.classList.contains('dark') ? 'light' : 'dark'); }
  if (!admin) return <div className="flex min-h-screen items-center justify-center text-slate-500">Loading…</div>;
  return (
    <div className="flex min-h-screen">
      <Sidebar collapsed={collapsed} setCollapsed={setCollapsed} open={open} setOpen={setOpen} onLogout={logout} />
      <div className="min-w-0 flex-1">
        <header className="sticky top-0 z-20 flex items-center justify-between border-b border-slate-200 bg-white/80 px-4 py-3 backdrop-blur dark:border-slate-800 dark:bg-slate-900/80">
          <button className="md:hidden" onClick={() => setOpen(true)} aria-label="Open menu"><Menu className="h-6 w-6" /></button>
          <span className="hidden text-sm text-slate-500 md:block">Signed in as {admin.name}</span>
          <button onClick={toggleTheme} className="btn-ghost !px-3 !py-2" aria-label="Toggle theme"><Sun className="hidden h-4 w-4 dark:block" /><Moon className="h-4 w-4 dark:hidden" /></button>
        </header>
        <main className="mx-auto max-w-7xl space-y-6 p-4 md:p-6">{children}</main>
      </div>
    </div>
  );
}
