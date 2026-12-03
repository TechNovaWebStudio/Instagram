'use client';
import { useEffect, useState, useCallback } from 'react';
import api, { errMsg } from '@/services/api';
export default function useFetch(url, params) {
  const [data, setData] = useState(null), [loading, setLoading] = useState(true), [error, setError] = useState('');
  const key = JSON.stringify(params || {});
  const load = useCallback(async () => {
    setLoading(true); setError('');
    try { setData((await api.get(url, { params: JSON.parse(key) })).data); }
    catch (e) { setError(errMsg(e)); } finally { setLoading(false); }
  }, [url, key]);
  useEffect(() => { load(); }, [load]);
  return { data, loading, error, reload: load };
}
