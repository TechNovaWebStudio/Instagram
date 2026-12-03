'use client';
import { useEffect, useState } from 'react';
import api, { errMsg } from '@/services/api';
import { Card, Skeleton, ErrorBox } from '@/components/ui';
import { useToast } from '@/components/ui/Toast';
import { applyTheme } from '@/utils/theme';

const TOGGLES = {
  monitoringSettings: [['activityLogging', 'Activity logging'], ['ipLogging', 'IP logging'], ['deviceInfo', 'Device information'], ['browserInfo', 'Browser information']],
  securitySettings: [['loginRateLimiting', 'Admin login rate limiting'], ['securityEventLogging', 'Security event logging']],
  retentionSettings: [['autoCleanup', 'Automatic data cleanup']],
  appearanceSettings: [['sidebarCollapsed', 'Collapse sidebar by default']],
};
const Toggle = ({ label, checked, onChange }) => (
  <label className="flex items-center justify-between py-2 text-sm"><span>{label}</span><input type="checkbox" className="h-5 w-5" checked={!!checked} onChange={(e) => onChange(e.target.checked)} /></label>
);
export default function SettingsPage() {
  const [s, setS] = useState(null), [error, setError] = useState(''), [busy, setBusy] = useState(false);
  const [toast, show] = useToast();
  useEffect(() => { api.get('/admin/settings').then((r) => setS(r.data)).catch((e) => setError(errMsg(e))); }, []);
  if (error) return <ErrorBox msg={error} />;
  if (!s) return <Skeleton className="h-96" />;
  const top = (k) => (v) => setS({ ...s, [k]: v });
  const nested = (g, k) => (v) => setS({ ...s, [g]: { ...s[g], [k]: v } });
  async function save() {
    setBusy(true);
    try { const r = await api.put('/admin/settings', s); setS(r.data); applyTheme(r.data.appearanceSettings.theme); show('Settings saved'); }
    catch (e) { show(errMsg(e), 'err'); } finally { setBusy(false); }
  }
  const sec = (title, children) => <Card><h2 className="mb-2 font-medium">{title}</h2>{children}</Card>;
  const toggles = (g) => TOGGLES[g].map(([k, l]) => <Toggle key={k} label={l} checked={s[g][k]} onChange={nested(g, k)} />);
  return (
    <>
      <div className="flex items-center justify-between"><h1 className="text-2xl font-semibold">Settings</h1><button className="btn" onClick={save} disabled={busy}>{busy ? 'Saving…' : 'Save changes'}</button></div>
      <div className="grid gap-4 lg:grid-cols-2">
        {sec('General', <div className="space-y-3">
          <input className="input" placeholder="Website name" value={s.websiteName} onChange={(e) => top('websiteName')(e.target.value)} />
          <input className="input" placeholder="Logo URL (https://…)" value={s.websiteLogo || ''} onChange={(e) => top('websiteLogo')(e.target.value)} />
          <textarea className="input" rows={3} placeholder="Description" value={s.websiteDescription} onChange={(e) => top('websiteDescription')(e.target.value)} />
          <select className="input" value={s.websiteStatus} onChange={(e) => top('websiteStatus')(e.target.value)}><option value="online">Online</option><option value="offline">Offline</option></select>
          <Toggle label="Maintenance mode" checked={s.maintenanceMode} onChange={top('maintenanceMode')} /></div>)}
        {sec('Monitoring', toggles('monitoringSettings'))}
        {sec('Security', <>{toggles('securitySettings')}<label className="mt-2 block text-sm">Session timeout (minutes)<input type="number" min={5} max={1440} className="input mt-1" value={s.securitySettings.sessionTimeoutMinutes} onChange={(e) => nested('securitySettings', 'sessionTimeoutMinutes')(+e.target.value)} /></label></>)}
        {sec('Data retention', <>{toggles('retentionSettings')}<label className="mt-2 block text-sm">Keep activity for (days)<input type="number" min={1} max={3650} className="input mt-1" value={s.retentionSettings.retentionDays} onChange={(e) => nested('retentionSettings', 'retentionDays')(+e.target.value)} /></label></>)}
        {sec('Appearance', <><select className="input mb-2" value={s.appearanceSettings.theme} onChange={(e) => nested('appearanceSettings', 'theme')(e.target.value)}><option value="light">Light</option><option value="dark">Dark</option><option value="system">System</option></select>{toggles('appearanceSettings')}</>)}
      </div>
      <p className="text-xs text-slate-500">Changing the admin password is on the Admin Profile page. Saving settings requires a superadmin account.</p>
      {toast}
    </>
  );
}
