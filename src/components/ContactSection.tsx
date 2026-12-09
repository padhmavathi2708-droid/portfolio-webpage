import { useState, type FormEvent } from 'react';
import {
  Check,
  Copy,
  ExternalLink,
  Linkedin,
  Mail,
  Pencil,
  Phone,
  RotateCcw,
  Send,
  X,
} from 'lucide-react';
import {
  CONTACT_PHONE,
  DEFAULT_EMAIL,
  GITHUB_URL,
  LINKEDIN_URL,
} from '../types/portfolio';

interface ContactSectionProps {
  email: string;
  onUpdateEmail: (nextEmail: string) => void;
}

export function ContactSection({ email, onUpdateEmail }: ContactSectionProps) {
  const [isEditingEmail, setIsEditingEmail] = useState(false);
  const [emailDraft, setEmailDraft] = useState(email);
  const [copiedField, setCopiedField] = useState<'phone' | 'email' | 'message' | null>(null);

  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [messageText, setMessageText] = useState('');
  const [formStatus, setFormStatus] = useState<'idle' | 'prepared'>('idle');
  const [formError, setFormError] = useState('');

  const copyValue = async (text: string, field: 'phone' | 'email' | 'message') => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(field);
      window.setTimeout(() => setCopiedField(null), 2000);
    } catch {
      setCopiedField(null);
    }
  };

  const handleSaveEmail = (event: FormEvent) => {
    event.preventDefault();
    const trimmed = emailDraft.trim();
    if (!trimmed) return;
    onUpdateEmail(trimmed);
    setIsEditingEmail(false);
  };

  const handleResetEmail = () => {
    setEmailDraft(DEFAULT_EMAIL);
    onUpdateEmail(DEFAULT_EMAIL);
    setIsEditingEmail(false);
  };

  const handleSendMessage = (event: FormEvent) => {
    event.preventDefault();
    if (!senderName.trim() || !senderEmail.trim() || !messageText.trim()) {
      setFormError('Please fill in your name, email, and message.');
      return;
    }
    setFormError('');

    const subject = encodeURIComponent(`Portfolio Inquiry from ${senderName.trim()}`);
    const body = encodeURIComponent(
      `Name: ${senderName.trim()}\nEmail: ${senderEmail.trim()}\n\n${messageText.trim()}`
    );
    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
    setFormStatus('prepared');
  };

  return (
    <section id="contact" className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-medium text-violet-300 tabular-nums">
            05. Get in Touch
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white [text-wrap:balance]">
            Contact
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-base">
            Open to AI &amp; Machine Learning learning opportunities, student collaborations, and project discussions.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Direct Channels */}
          <div className="space-y-4 lg:col-span-5">
            {/* Mobile */}
            <div className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-[#11182D] p-5">
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-violet-400/25 bg-violet-500/10 text-violet-300">
                  <Phone className="h-4 w-4" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-slate-400">Mobile</p>
                  <a
                    href={`tel:${CONTACT_PHONE}`}
                    className="mt-0.5 block truncate font-mono text-sm font-medium text-white tabular-nums hover:text-violet-300"
                  >
                    {CONTACT_PHONE}
                  </a>
                </div>
              </div>

              <button
                type="button"
                onClick={() => copyValue(CONTACT_PHONE, 'phone')}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-white/15 bg-[#161F3B] px-3 py-1.5 text-xs font-medium text-slate-200 whitespace-nowrap shrink-0 transition-colors hover:border-violet-400/60 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
              >
                {copiedField === 'phone' ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-violet-300" aria-hidden="true" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    Copy
                  </>
                )}
              </button>
            </div>

            {/* Editable Email */}
            <div className="rounded-xl border border-white/10 bg-[#11182D] p-5">
              {!isEditingEmail ? (
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-violet-400/25 bg-violet-500/10 text-violet-300">
                      <Mail className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs text-slate-400">Email (Editable)</p>
                      <a
                        href={`mailto:${email}`}
                        className="mt-0.5 block truncate text-sm font-medium text-white hover:text-violet-300"
                      >
                        {email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => copyValue(email, 'email')}
                      aria-label="Copy email address"
                      className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-[#161F3B] text-slate-200 transition-colors hover:border-violet-400/60 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
                    >
                      {copiedField === 'email' ? (
                        <Check className="h-3.5 w-3.5 text-violet-300" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" />
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setEmailDraft(email);
                        setIsEditingEmail(true);
                      }}
                      aria-label="Edit email address"
                      className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-white/15 bg-[#161F3B] px-3 text-xs font-medium text-slate-200 whitespace-nowrap shrink-0 transition-colors hover:border-violet-400/60 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
                    >
                      <Pencil className="h-3.5 w-3.5 text-violet-300" aria-hidden="true" />
                      Edit
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSaveEmail} className="space-y-3">
                  <label className="block">
                    <span className="text-xs font-medium text-slate-300">Update Email Address</span>
                    <input
                      type="email"
                      required
                      value={emailDraft}
                      onChange={(e) => setEmailDraft(e.target.value)}
                      className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#0B1020] px-3.5 py-2 text-sm text-white focus:border-violet-400 focus:outline-none"
                    />
                  </label>
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="submit"
                      className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-gradient-to-r from-violet-600 to-purple-600 px-3.5 py-1.5 text-xs font-semibold text-white"
                    >
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      Save
                    </button>
                    <button
                      type="button"
                      onClick={() => setIsEditingEmail(false)}
                      className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-white/15 bg-[#0B1020] px-3 py-1.5 text-xs font-medium text-slate-200"
                    >
                      <X className="h-3.5 w-3.5" aria-hidden="true" />
                      Cancel
                    </button>
                    <button
                      type="button"
                      onClick={handleResetEmail}
                      className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-white/10 px-3 py-1.5 text-xs font-medium text-slate-400 hover:text-white"
                    >
                      <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                      Reset
                    </button>
                  </div>
                </form>
              )}
            </div>

            {/* GitHub & LinkedIn Links */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-1">
              <a
                href={GITHUB_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-[#11182D] p-5 transition-all duration-150 hover:-translate-y-0.5 hover:border-violet-400/50"
              >
                <div className="min-w-0">
                  <p className="text-xs text-slate-400">GitHub</p>
                  <p className="mt-0.5 truncate text-sm font-medium text-white group-hover:text-violet-300">
                    github.com/padhmavathi2708-droid
                  </p>
                </div>
                <ExternalLink className="h-4 w-4 shrink-0 text-slate-400 group-hover:text-violet-300" aria-hidden="true" />
              </a>

              <a
                href={LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-[#11182D] p-5 transition-all duration-150 hover:-translate-y-0.5 hover:border-violet-400/50"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <Linkedin className="h-4 w-4 shrink-0 text-violet-300" aria-hidden="true" />
                  <div className="min-w-0">
                    <p className="text-xs text-slate-400">LinkedIn</p>
                    <p className="mt-0.5 truncate text-sm font-medium text-white group-hover:text-violet-300">
                      Padhmavathi P.
                    </p>
                  </div>
                </div>
                <ExternalLink className="h-4 w-4 shrink-0 text-slate-400 group-hover:text-violet-300" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Interactive Message Composer */}
          <div className="rounded-2xl border border-white/10 bg-[#11182D] p-6 sm:p-7 lg:col-span-7">
            <h3 className="font-display text-lg font-bold text-white">Send a Message</h3>
            <p className="mt-1 text-xs text-slate-400">
              Compose an email addressed to <span className="text-slate-200">{email}</span>
            </p>

            <form onSubmit={handleSendMessage} className="mt-5 space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="text-xs font-medium text-slate-300">Your Name</span>
                  <input
                    type="text"
                    required
                    placeholder="Enter your name"
                    value={senderName}
                    onChange={(e) => {
                      setSenderName(e.target.value);
                      setFormStatus('idle');
                    }}
                    className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#0B1020] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-violet-400 focus:outline-none"
                  />
                </label>

                <label className="block">
                  <span className="text-xs font-medium text-slate-300">Your Email</span>
                  <input
                    type="email"
                    required
                    placeholder="you@example.com"
                    value={senderEmail}
                    onChange={(e) => {
                      setSenderEmail(e.target.value);
                      setFormStatus('idle');
                    }}
                    className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#0B1020] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-violet-400 focus:outline-none"
                  />
                </label>
              </div>

              <label className="block">
                <span className="text-xs font-medium text-slate-300">Message</span>
                <textarea
                  rows={4}
                  required
                  placeholder="Write your message..."
                  value={messageText}
                  onChange={(e) => {
                    setMessageText(e.target.value);
                    setFormStatus('idle');
                  }}
                  className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#0B1020] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-violet-400 focus:outline-none"
                />
              </label>

              {formError && (
                <p role="alert" className="text-xs font-medium text-rose-300">
                  {formError}
                </p>
              )}

              {formStatus === 'prepared' && (
                <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-violet-400/30 bg-violet-500/10 px-4 py-3 text-xs text-slate-200">
                  <span>Email draft opened for {email}.</span>
                  <button
                    type="button"
                    onClick={() =>
                      copyValue(
                        `To: ${email}\nFrom: ${senderName} (${senderEmail})\n\n${messageText}`,
                        'message'
                      )
                    }
                    className="inline-flex items-center gap-1.5 font-semibold text-violet-300 hover:text-white"
                  >
                    {copiedField === 'message' ? 'Copied Message' : 'Copy Message Text'}
                  </button>
                </div>
              )}

              <div className="pt-1">
                <button
                  type="submit"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-purple-600 px-6 py-2.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-transform duration-150 hover:-translate-y-0.5 hover:from-violet-500 hover:to-purple-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  Send Email
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
