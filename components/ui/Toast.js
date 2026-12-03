'use client';
import { useState, useCallback } from 'react';
export function useToast() {
  const [t, setT] = useState(null);
  const show = useCallback((msg, type = 'ok') => { setT({ msg, type }); setTimeout(() => setT(null), 3000); }, []);
  const node = t && <div className={`fixed bottom-4 right-4 z-50 rounded-xl px-4 py-3 text-sm text-white shadow-lg ${t.type === 'ok' ? 'bg-emerald-600' : 'bg-rose-600'}`}>{t.msg}</div>;
  return [node, show];
}
