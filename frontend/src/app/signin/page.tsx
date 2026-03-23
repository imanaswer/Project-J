'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Dumbbell, Eye, EyeOff, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { cn } from '@/lib/utils';

type Tab   = 'signin' | 'signup';
type State = 'idle' | 'loading' | 'success' | 'error';

export default function SignInPage() {
  const router = useRouter();
  const [tab, setTab]     = useState<Tab>('signin');
  const [state, setState] = useState<State>('idle');
  const [error, setError] = useState('');
  const [showPw, setShowPw] = useState(false);

  // Sign in fields
  const [siEmail, setSiEmail] = useState('');
  const [siPw,    setSiPw]    = useState('');

  // Sign up fields
  const [suName,    setSuName]    = useState('');
  const [suEmail,   setSuEmail]   = useState('');
  const [suPw,      setSuPw]      = useState('');
  const [suConfirm, setSuConfirm] = useState('');
  const [suSport,   setSuSport]   = useState('');

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!siEmail || !siPw) { setError('Please fill in all fields.'); return; }
    setState('loading'); setError('');
    await new Promise(r => setTimeout(r, 1200));
    // TODO: POST /api/v1/auth/login
    setState('success');
    setTimeout(() => router.push('/sessions'), 1000);
  };

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!suName || !suEmail || !suPw) { setError('Please fill in all required fields.'); return; }
    if (suPw !== suConfirm)           { setError('Passwords do not match.'); return; }
    if (suPw.length < 8)              { setError('Password must be at least 8 characters.'); return; }
    setState('loading'); setError('');
    await new Promise(r => setTimeout(r, 1400));
    // TODO: POST /api/v1/auth/register
    setState('success');
    setTimeout(() => router.push('/sessions'), 1000);
  };

  return (
    <div className="min-h-screen bg-black-base flex items-center justify-center px-4 py-16 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_60%_at_50%_40%,rgba(177,18,38,0.10)_0%,transparent_70%)] pointer-events-none" />

      <div className="w-full max-w-md relative z-10">
        {/* Logo */}
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2 no-underline group">
            <div className="w-12 h-12 bg-red-primary rounded-xl flex items-center justify-center transition-transform group-hover:scale-105">
              <Dumbbell className="w-7 h-7 text-white-primary" />
            </div>
            <span className="text-white-primary font-bold text-2xl font-heading">GameOn</span>
          </Link>
          <p className="text-grey-muted mt-3 text-sm">
            {tab === 'signin' ? 'Welcome back! Sign in to continue.' : 'Create your free account today.'}
          </p>
        </div>

        {/* Card */}
        <div className="bg-grey-surface border border-grey-border rounded-card overflow-hidden">
          {/* Tabs */}
          <div className="grid grid-cols-2 border-b border-grey-border">
            {(['signin', 'signup'] as Tab[]).map(t => (
              <button
                key={t}
                onClick={() => { setTab(t); setState('idle'); setError(''); }}
                className={cn(
                  'py-4 text-sm font-semibold transition-all font-sans',
                  tab === t
                    ? 'text-white-primary border-b-2 border-red-primary bg-black-base'
                    : 'text-grey-muted hover:text-white-primary'
                )}
              >
                {t === 'signin' ? 'Sign In' : 'Create Account'}
              </button>
            ))}
          </div>

          <div className="p-7">
            {/* Success banner */}
            {state === 'success' && (
              <div className="bg-emerald-500/10 border border-emerald-500/40 rounded-lg px-4 py-3 text-sm text-emerald-400 mb-5 flex items-center gap-2">
                ✓ {tab === 'signin' ? 'Signed in! Redirecting…' : 'Account created! Redirecting…'}
              </div>
            )}
            {/* Error banner */}
            {error && (
              <div className="bg-red-primary/10 border border-red-primary/40 rounded-lg px-4 py-3 text-sm text-red-primary mb-5">
                {error}
              </div>
            )}

            {/* ── SIGN IN ── */}
            {tab === 'signin' && (
              <form onSubmit={handleSignIn} className="space-y-4">
                <Field label="Email Address" required>
                  <input type="email" value={siEmail} onChange={e => setSiEmail(e.target.value)} placeholder="you@email.com" autoComplete="email" />
                </Field>
                <Field label="Password" required suffix={
                  <button type="button" onClick={() => setShowPw(p => !p)} className="text-grey-muted hover:text-white-primary">
                    {showPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                }>
                  <input type={showPw ? 'text' : 'password'} value={siPw} onChange={e => setSiPw(e.target.value)} placeholder="Your password" autoComplete="current-password" />
                </Field>
                <div className="flex justify-end">
                  <button type="button" className="text-xs text-red-primary hover:text-red-hover transition-colors">
                    Forgot password?
                  </button>
                </div>
                <Button type="submit" variant="primary" className="w-full py-3" disabled={state === 'loading'}>
                  {state === 'loading' ? <><Loader2 className="w-4 h-4 animate-spin" /> Signing in…</> : 'Sign In →'}
                </Button>
                <Divider />
                <SocialButtons />
                <p className="text-center text-sm text-grey-muted">
                  No account?{' '}
                  <button type="button" className="text-white-primary font-semibold hover:text-red-primary transition-colors" onClick={() => setTab('signup')}>
                    Sign up free
                  </button>
                </p>
              </form>
            )}

            {/* ── SIGN UP ── */}
            {tab === 'signup' && (
              <form onSubmit={handleSignUp} className="space-y-4">
                <Field label="Full Name" required>
                  <input type="text" value={suName} onChange={e => setSuName(e.target.value)} placeholder="Your full name" autoComplete="name" />
                </Field>
                <Field label="Email Address" required>
                  <input type="email" value={suEmail} onChange={e => setSuEmail(e.target.value)} placeholder="you@email.com" autoComplete="email" />
                </Field>
                <Field label="Favourite Sport">
                  <select value={suSport} onChange={e => setSuSport(e.target.value)}>
                    <option value="">Select a sport…</option>
                    {['Basketball','Tennis','Soccer','Swimming','Running','Boxing','Yoga'].map(s => <option key={s}>{s}</option>)}
                  </select>
                </Field>
                <div className="grid grid-cols-2 gap-3">
                  <Field label="Password" required>
                    <input type="password" value={suPw} onChange={e => setSuPw(e.target.value)} placeholder="Min 8 chars" minLength={8} />
                  </Field>
                  <Field label="Confirm" required>
                    <input type="password" value={suConfirm} onChange={e => setSuConfirm(e.target.value)} placeholder="Repeat" />
                  </Field>
                </div>
                <p className="text-xs text-grey-muted">
                  By signing up you agree to our{' '}
                  <Link href="#" className="text-white-primary hover:text-red-primary no-underline">Terms</Link> and{' '}
                  <Link href="#" className="text-white-primary hover:text-red-primary no-underline">Privacy Policy</Link>.
                </p>
                <Button type="submit" variant="primary" className="w-full py-3" disabled={state === 'loading'}>
                  {state === 'loading' ? <><Loader2 className="w-4 h-4 animate-spin" /> Creating account…</> : 'Create Account →'}
                </Button>
                <Divider />
                <SocialButtons />
                <p className="text-center text-sm text-grey-muted">
                  Already have an account?{' '}
                  <button type="button" className="text-white-primary font-semibold hover:text-red-primary transition-colors" onClick={() => setTab('signin')}>
                    Sign in
                  </button>
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function Field({ label, required, children, suffix }: {
  label: string; required?: boolean;
  children: React.ReactElement;
  suffix?: React.ReactNode;
}) {
  return (
    <div className="space-y-1.5">
      <label className="block text-xs font-semibold text-grey-muted uppercase tracking-wide">
        {label}{required && <span className="text-red-primary ml-0.5">*</span>}
      </label>
      <div className="relative">
        <div className="
          [&>input]:w-full [&>input]:bg-black-base [&>input]:border-2 [&>input]:border-grey-border
          [&>input]:rounded-lg [&>input]:px-4 [&>input]:py-2.5 [&>input]:text-white-primary
          [&>input]:text-sm [&>input]:outline-none [&>input:focus]:border-red-primary
          [&>input]:transition-colors [&>input]:font-sans [&>input]:pr-10
          [&>select]:w-full [&>select]:bg-black-base [&>select]:border-2 [&>select]:border-grey-border
          [&>select]:rounded-lg [&>select]:px-4 [&>select]:py-2.5 [&>select]:text-white-primary
          [&>select]:text-sm [&>select]:outline-none [&>select:focus]:border-red-primary
          [&>select]:transition-colors [&>select]:font-sans
        ">
          {children}
        </div>
        {suffix && (
          <div className="absolute right-3 top-1/2 -translate-y-1/2">{suffix}</div>
        )}
      </div>
    </div>
  );
}

function Divider() {
  return (
    <div className="flex items-center gap-3">
      <div className="flex-1 h-px bg-grey-border" />
      <span className="text-grey-muted text-xs">or continue with</span>
      <div className="flex-1 h-px bg-grey-border" />
    </div>
  );
}

function SocialButtons() {
  return (
    <div className="grid grid-cols-2 gap-3">
      {[{ icon: 'G', label: 'Google' }, { icon: '🍎', label: 'Apple' }].map(({ icon, label }) => (
        <button
          key={label}
          type="button"
          className="flex items-center justify-center gap-2 py-2.5 border-2 border-grey-border rounded-button text-sm font-medium text-white-primary hover:border-white-primary hover:bg-grey-border transition-all"
        >
          <span className="text-base">{icon}</span> {label}
        </button>
      ))}
    </div>
  );
}
