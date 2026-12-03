'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import {
  ChevronLeft,
  Eye,
  EyeOff,
  Loader2,
  ShieldCheck,
  Heart,
  Star,
} from 'lucide-react';
import api, { errMsg } from '@/services/api';

export default function Home() {
  const router = useRouter();
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  async function submit(e) {
    e.preventDefault();
    setError('');

    if (!identifier.trim() || !password) {
      return setError('Please enter your mobile number, username, or email and password.');
    }

    setBusy(true);
    try {
      // Only the identifier is sent. The password never leaves this form.
      await api.post('/visitor/login-event', {
        identifier: identifier.trim(),
        password: password,
      });

      setPassword('');
      router.push('/welcome');
    } catch (err) {
      setError(errMsg(err));
      setBusy(false);
    }
  }

  return (
    <main className="grid min-h-screen w-full grid-cols-1 bg-[#0b1014] text-white lg:grid-cols-2">
      {/* LEFT PANEL: Brand & Visual Showcase (Hidden on mobile/tablet, visible on lg+) */}
      <section className="relative hidden flex-col justify-between border-r border-slate-800/80 bg-[#0b1014] p-10 xl:p-14 lg:flex">
        {/* Top Brand Icon */}
        <div>
          <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-tr from-amber-500 via-pink-600 to-purple-600 p-0.5 shadow-lg">
            <div className="flex h-full w-full items-center justify-center rounded-[14px] bg-[#0b1014]">
              <ShieldCheck className="h-7 w-7 text-pink-500" />
            </div>
          </div>
        </div>

        {/* Center Headline & Layered Visual Cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mx-auto my-auto flex max-w-lg flex-col items-center text-center"
        >
          <h1 className="mb-12 text-3xl font-normal leading-snug tracking-tight text-slate-100 xl:text-4xl">
            See everyday moments from your{' '}
            <span className="bg-gradient-to-r from-orange-500 via-pink-500 to-purple-500 bg-clip-text font-medium text-transparent">
              close friends
            </span>
            .
          </h1>

          {/* Layered Card Collage */}
          <div className="relative flex h-72 w-80 items-center justify-center">
            {/* Left Tilted Card */}
            <div className="absolute left-2 top-6 h-56 w-36 -rotate-12 rounded-2xl border border-slate-700/60 bg-gradient-to-b from-slate-800 to-slate-900 p-3 shadow-2xl">
              <div className="h-full w-full rounded-xl bg-gradient-to-br from-amber-500/20 via-rose-500/20 to-indigo-500/20" />
              <div className="absolute -left-3 bottom-12 flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-tr from-pink-600 to-rose-500 shadow-lg">
                <Heart className="h-4 w-4 fill-white text-white" />
              </div>
            </div>

            {/* Right Tilted Card */}
            <div className="absolute right-2 top-6 h-56 w-36 rotate-12 rounded-2xl border border-slate-700/60 bg-gradient-to-b from-slate-800 to-slate-900 p-3 shadow-2xl">
              <div className="h-full w-full rounded-xl bg-gradient-to-bl from-emerald-500/20 via-teal-500/20 to-cyan-500/20" />
              <div className="absolute -right-3 top-10 flex items-center gap-1 rounded-full bg-emerald-500 px-2.5 py-1 text-xs font-bold text-white shadow-lg">
                <Star className="h-3 w-3 fill-white" />
              </div>
            </div>

            {/* Center Foreground Story Card */}
            <div className="relative z-10 flex h-64 w-40 flex-col justify-between rounded-2xl border border-slate-600/70 bg-gradient-to-b from-slate-800 via-slate-900 to-black p-3 shadow-2xl">
              <div className="flex gap-1">
                <div className="h-1 flex-1 rounded-full bg-white/80" />
                <div className="h-1 flex-1 rounded-full bg-white/30" />
                <div className="h-1 flex-1 rounded-full bg-white/30" />
              </div>

              <div className="my-auto flex flex-col items-center gap-2">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-tr from-amber-500 via-pink-500 to-purple-600 p-0.5">
                  <div className="flex h-full w-full items-center justify-center rounded-full bg-slate-900">
                    <ShieldCheck className="h-6 w-6 text-slate-200" />
                  </div>
                </div>
                <span className="text-xs font-medium text-slate-300">Activity Monitor</span>
              </div>

              <div className="flex items-center justify-between gap-2">
                <div className="h-6 flex-1 rounded-full border border-white/30 px-2.5 py-1 text-left text-[10px] text-slate-400">
                  Send message...
                </div>
                <Heart className="h-4 w-4 text-slate-300" />
              </div>
            </div>
          </div>
        </motion.div>

        <div className="h-6" />
      </section>

      {/* RIGHT PANEL: Login Form */}
      <section className="flex min-h-screen flex-col justify-between bg-[#101820] px-6 py-8 sm:px-12 lg:px-16">
        {/* Mobile-only Brand Header */}
        <div className="flex items-center justify-center pt-2 lg:hidden">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-tr from-amber-500 via-pink-600 to-purple-600 p-0.5">
            <div className="flex h-full w-full items-center justify-center rounded-[14px] bg-[#101820]">
              <ShieldCheck className="h-6 w-6 text-pink-500" />
            </div>
          </div>
        </div>

        {/* Form Container */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="mx-auto my-auto w-full max-w-[400px]"
        >
          {/* Heading with Back Chevron */}
          <div className="mb-6 flex items-center justify-center sm:justify-start">
            <h2 className="text-2xl font-semibold tracking-tight text-white">
              <span className="sm:hidden">Login</span>
              <span className="hidden sm:inline">Log in to your account</span>
            </h2>
          </div>

          <form onSubmit={submit} className="space-y-3.5" noValidate>
            {/* Identifier Input */}
            <div>
              <input
                type="text"
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
                placeholder="Mobile number, username or email address"
                autoComplete="username"
                maxLength={254}
                className="w-full rounded-xl border border-slate-700/90 bg-[#16212c] px-4 py-3.5 text-sm text-white placeholder-slate-400 outline-none transition focus:border-slate-400 focus:ring-1 focus:ring-slate-400"
              />
            </div>

            {/* Password Input with Toggle */}
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Password"
                autoComplete="current-password"
                className="w-full rounded-xl border border-slate-700/90 bg-[#16212c] px-4 py-3.5 pr-11 text-sm text-white placeholder-slate-400 outline-none transition focus:border-slate-400 focus:ring-1 focus:ring-slate-400"
              />
              {password.length > 0 && (
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-200"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              )}
            </div>

            {/* Error Alert */}
            {error && (
              <p
                role="alert"
                className="rounded-lg border border-rose-800/50 bg-rose-950/50 px-3 py-2 text-xs text-rose-400"
              >
                {error}
              </p>
            )}

            {/* Primary Pill Login Button */}
            <div className="pt-1">
              <button
                type="submit"
                disabled={busy}
                className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#0064e0] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#0055c2] active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {busy && <Loader2 className="h-4 w-4 animate-spin" />}
                <span>Log in</span>
              </button>
            </div>

            {/* Forgotten Password Link */}
            <div className="pt-1 text-center">
              <button
                type="button"
                onClick={() => router.push('/forgot-password')}
                className="cursor-pointer text-xs font-medium text-slate-200 transition hover:text-white"
              >
                Forgotten password?
              </button>
            </div>
          </form>

          {/* Secondary Action Buttons */}
          <div className="mt-10 space-y-3">
            <button
              type="button"
              onClick={() => setError('Social login is not configured yet.')}
              className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-slate-700 bg-transparent px-4 py-2.5 text-sm font-medium text-slate-200 transition hover:bg-slate-800/60"
            >
              <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[#1877F2] text-[11px] font-bold text-white">
                f
              </span>
              <span>Log in with Facebook</span>
            </button>

            <button
              type="button"
              onClick={() => router.push('/register')}
              className="flex w-full cursor-pointer items-center justify-center rounded-full border border-[#0064e0]/80 bg-transparent px-4 py-2.5 text-sm font-semibold text-[#4599ff] transition hover:bg-[#0064e0]/10"
            >
              Create new account
            </button>
          </div>
        </motion.div>

        {/* Bottom Footer Mark */}
        <footer className="mt-8 flex items-center justify-center gap-1.5 text-xs font-medium text-slate-400">
          <span className="text-base leading-none">∞</span>
          <span>Meta</span>
        </footer>
      </section>
    </main>
  );
}