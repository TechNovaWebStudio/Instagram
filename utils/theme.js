export function applyTheme(t) {
  localStorage.setItem('theme', t);
  const d = t === 'dark' || (t === 'system' && matchMedia('(prefers-color-scheme: dark)').matches);
  document.documentElement.classList.toggle('dark', d);
}
export const fmt = (d) => (d ? new Date(d).toLocaleString() : '—');
