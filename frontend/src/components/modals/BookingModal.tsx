'use client';
import { useState, useEffect } from 'react';
import { X, MapPin, Clock, User, CheckCircle, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import type { Session } from '@/types';

interface BookingModalProps {
  session: Session;
  open: boolean;
  onClose: () => void;
}

type Step = 'form' | 'confirm' | 'success';

export function BookingModal({ session, open, onClose }: BookingModalProps) {
  const [step, setStep]       = useState<Step>('form');
  const [loading, setLoading] = useState(false);
  const [name, setName]       = useState('');
  const [email, setEmail]     = useState('');
  const [phone, setPhone]     = useState('');
  const [date, setDate]       = useState('');
  const [notes, setNotes]     = useState('');

  // Reset on open
  useEffect(() => {
    if (open) {
      setStep('form');
      setName(''); setEmail(''); setPhone(''); setDate(''); setNotes('');
    }
  }, [open]);

  // Close on Escape
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  // Lock body scroll
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  if (!open) return null;

  const isFormValid = name.trim() && email.includes('@') && date;

  const handleConfirm = async () => {
    setLoading(true);
    await new Promise(r => setTimeout(r, 1300));
    setLoading(false);
    setStep('success');
  };

  const formattedDate = date
    ? new Date(date).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })
    : '';

  return (
    <div
      className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black-base/80 backdrop-blur-sm animate-fade-in"
      onClick={e => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div className="bg-grey-surface border border-grey-border rounded-card w-full max-w-md shadow-2xl animate-scale-in max-h-[90vh] overflow-y-auto">

        {/* ── Header ── */}
        <div className="flex items-start justify-between p-6 border-b border-grey-border sticky top-0 bg-grey-surface z-10">
          <div>
            <p className="text-xs text-red-primary font-semibold uppercase tracking-widest mb-1">
              {step === 'success' ? 'Booking Confirmed!' : 'Book a Session'}
            </p>
            <h2 className="text-white-primary font-semibold text-lg font-heading leading-snug">{session.title}</h2>
          </div>
          <button onClick={onClose} className="text-grey-muted hover:text-white-primary transition-colors ml-4 shrink-0">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* ── Step 1: Form ── */}
        {step === 'form' && (
          <div className="p-6 space-y-5">
            {/* Session summary */}
            <div className="bg-black-base rounded-xl p-4 space-y-2">
              <div className="flex items-center gap-2 text-grey-muted text-sm">
                <MapPin className="w-4 h-4 shrink-0" /> {session.location}
              </div>
              <div className="flex items-center gap-2 text-grey-muted text-sm">
                <Clock className="w-4 h-4 shrink-0" /> {session.time}
              </div>
              <div className="flex items-center gap-2 text-grey-muted text-sm">
                <User className="w-4 h-4 shrink-0" /> {session.coach}
              </div>
              <div className="pt-2 border-t border-grey-border flex justify-between items-center">
                <span className="text-grey-muted text-sm">Price</span>
                <span className="text-white-primary font-semibold">{session.price}</span>
              </div>
            </div>

            <Field label="Full Name" required>
              <input type="text" value={name} onChange={e => setName(e.target.value)} placeholder="Your full name" />
            </Field>
            <Field label="Email Address" required>
              <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="you@email.com" />
            </Field>
            <Field label="Phone Number">
              <input type="tel" value={phone} onChange={e => setPhone(e.target.value)} placeholder="+1 (555) 000-0000" />
            </Field>
            <Field label="Preferred Date" required>
              <input type="date" value={date} onChange={e => setDate(e.target.value)} min={new Date().toISOString().split('T')[0]} />
            </Field>
            <Field label="Additional Notes">
              <textarea value={notes} onChange={e => setNotes(e.target.value)} placeholder="Any questions or special requirements..." rows={3} />
            </Field>

            <Button
              variant="primary"
              className="w-full"
              disabled={!isFormValid}
              onClick={() => setStep('confirm')}
            >
              Continue to Confirm →
            </Button>
          </div>
        )}

        {/* ── Step 2: Confirm ── */}
        {step === 'confirm' && (
          <div className="p-6 space-y-5">
            <p className="text-grey-muted text-sm">Please review your booking before confirming.</p>

            <div className="bg-black-base rounded-xl p-4 space-y-3">
              {[
                ['Session',   session.title],
                ['Coach',     session.coach],
                ['Location',  session.location],
                ['Schedule',  session.time],
                ['Date',      formattedDate],
                ['Name',      name],
                ['Email',     email],
                ...(phone ? [['Phone', phone]] : []),
                ...(notes ? [['Notes', notes]] : []),
              ].map(([label, value]) => (
                <div key={label} className="flex justify-between gap-4 text-sm">
                  <span className="text-grey-muted">{label}</span>
                  <span className="text-white-primary text-right">{value}</span>
                </div>
              ))}
              <div className="border-t border-grey-border pt-3 flex justify-between">
                <span className="text-grey-muted font-semibold">Total</span>
                <span className="text-white-primary font-bold text-lg">{session.price}</span>
              </div>
            </div>

            <div className="flex gap-3">
              <Button variant="secondary" className="flex-1" onClick={() => setStep('form')}>
                ← Edit
              </Button>
              <Button variant="primary" className="flex-1" onClick={handleConfirm} disabled={loading}>
                {loading ? (
                  <span className="flex items-center gap-2">
                    <Loader2 className="w-4 h-4 animate-spin" /> Booking…
                  </span>
                ) : 'Confirm Booking ✓'}
              </Button>
            </div>
          </div>
        )}

        {/* ── Step 3: Success ── */}
        {step === 'success' && (
          <div className="p-8 text-center space-y-4">
            <div className="flex justify-center">
              <CheckCircle className="w-16 h-16 text-emerald-500" />
            </div>
            <h3 className="text-white-primary font-bold text-xl font-heading">
              You&apos;re all set, {name.split(' ')[0]}!
            </h3>
            <p className="text-grey-muted text-sm leading-relaxed">
              Your booking for <strong className="text-white-primary">{session.title}</strong> on{' '}
              <strong className="text-white-primary">{formattedDate}</strong> is confirmed.
              A confirmation has been sent to <strong className="text-white-primary">{email}</strong>.
            </p>
            <div className="bg-black-base rounded-xl p-4 space-y-2 text-left text-sm">
              <div className="flex justify-between"><span className="text-grey-muted">Session</span><span className="text-white-primary">{session.title}</span></div>
              <div className="flex justify-between"><span className="text-grey-muted">Coach</span><span className="text-white-primary">{session.coach}</span></div>
              <div className="flex justify-between"><span className="text-grey-muted">Location</span><span className="text-white-primary">{session.location}</span></div>
            </div>
            <Button variant="primary" className="w-full" onClick={onClose}>Done</Button>
          </div>
        )}
      </div>
    </div>
  );
}

function Field({
  label, required, children,
}: {
  label: string; required?: boolean; children: React.ReactElement;
}) {
  return (
    <div className="space-y-1.5">
      <label className="block text-xs font-semibold text-grey-muted uppercase tracking-wide">
        {label}{required && <span className="text-red-primary ml-0.5">*</span>}
      </label>
      <div className="
        [&>input]:w-full [&>input]:bg-black-base [&>input]:border-2 [&>input]:border-grey-border
        [&>input]:rounded-lg [&>input]:px-4 [&>input]:py-2.5 [&>input]:text-white-primary
        [&>input]:text-sm [&>input]:outline-none [&>input:focus]:border-red-primary
        [&>input]:transition-colors [&>input]:font-sans
        [&>textarea]:w-full [&>textarea]:bg-black-base [&>textarea]:border-2 [&>textarea]:border-grey-border
        [&>textarea]:rounded-lg [&>textarea]:px-4 [&>textarea]:py-2.5 [&>textarea]:text-white-primary
        [&>textarea]:text-sm [&>textarea]:outline-none [&>textarea:focus]:border-red-primary
        [&>textarea]:transition-colors [&>textarea]:font-sans [&>textarea]:resize-none
      ">
        {children}
      </div>
    </div>
  );
}
