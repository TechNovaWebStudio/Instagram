'use client';
import { useState } from 'react';
import { Eye, EyeOff, Lock } from 'lucide-react';
export default function PasswordInput({ value, onChange, placeholder = 'Password', autoComplete = 'current-password' }) {
  const [show, setShow] = useState(false);
  return (
    <div className="relative">
      <Lock className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
      <input className="input pl-10 pr-10" type={show ? 'text' : 'password'} value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} autoComplete={autoComplete} />
      <button type="button" onClick={() => setShow(!show)} aria-label="Show or hide password" className="absolute right-3 top-3 text-slate-400">
        {show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
      </button>
    </div>
  );
}
