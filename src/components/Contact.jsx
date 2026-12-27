import { useState } from 'react';
import { motion } from 'motion/react';
import {
  Check,
  Copy,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
  Send,
  Sparkles,
  Terminal,
} from 'lucide-react';
import { personalData } from '../data/portfolioData';
import { GithubIcon, LinkedinIcon } from './SocialIcons';
import { SectionHeading } from './ui/section-heading';
import { SpotlightCard } from './ui/spotlight-card';
import { MagneticButton } from './ui/magnetic-button';

const INITIAL_FORM = { name: '', email: '', subject: '', message: '' };

export function Contact() {
  const [copiedField, setCopiedField] = useState(null);
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [statusMessage, setStatusMessage] = useState('');

  const handleCopy = async (value, field) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      window.setTimeout(() => setCopiedField(null), 2000);
    } catch {
      setStatusMessage(`Could not access clipboard. Copy manually: ${value}`);
    }
  };

  const validate = () => {
    const next = {};
    if (formData.name.trim().length < 2) {
      next.name = 'Please enter your name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (formData.message.trim().length < 10) {
      next.message = 'Please write at least 10 characters about your inquiry.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const buildDraftText = () => {
    const subj = formData.subject.trim() || `Portfolio Inquiry from ${formData.name.trim()}`;
    const body = [
      `Name: ${formData.name.trim()}`,
      `Email: ${formData.email.trim()}`,
      '',
      formData.message.trim(),
    ].join('\n');
    return { subj, body };
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const { subj, body } = buildDraftText();
    const mailtoUrl = `mailto:${personalData.email}?subject=${encodeURIComponent(
      subj
    )}&body=${encodeURIComponent(body)}`;

    // Honest delivery without a fake server endpoint: opens the user's mail app with the validated draft
    window.location.href = mailtoUrl;
    setStatusMessage(
      `Opening your email app with a pre-filled draft to ${personalData.email}. Prefer webmail? Click "Copy Draft" below.`
    );
  };

  const handleCopyDraft = async () => {
    if (!validate()) return;
    const { subj, body } = buildDraftText();
    const fullText = `To: ${personalData.email}\nSubject: ${subj}\n\n${body}`;
    await handleCopy(fullText, 'draft');
    setStatusMessage('Message draft copied! Paste it into your preferred email client.');
  };

  return (
    <section id="contact" className="py-24 sm:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          eyebrow="06 // Contact"
          icon={Terminal}
          title="Have an Idea?"
          highlight="Let's Build Something Intelligent."
          description={personalData.availability}
          align="center"
          className="mb-14"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Column: Verified Channels */}
          <motion.div
            initial={{ opacity: 0.9, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.01 }}
            transition={{ duration: 0.32 }}
            className="lg:col-span-5 flex flex-col gap-5"
          >
            <SpotlightCard glass className="p-6 sm:p-7">
              <h3 className="text-lg font-bold text-white flex items-center gap-2 mb-5">
                <Sparkles className="w-4 h-4 text-cyan-400" />
                <span>Direct Channels</span>
              </h3>

              <div className="space-y-3.5">
                {/* Email */}
                <div className="rounded-xl border border-white/8 bg-white/[0.03] p-4 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-10 h-10 rounded-lg bg-cyan-500/12 border border-cyan-400/25 flex items-center justify-center text-cyan-300 shrink-0">
                      <Mail className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-[10px] font-mono uppercase tracking-wider text-slate-400">
                        Email
                      </div>
                      <a
                        href={personalData.links.email}
                        className="text-xs sm:text-sm font-mono text-white hover:text-cyan-300 transition-colors truncate block"
                      >
                        {personalData.email}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy(personalData.email, 'email')}
                    aria-label="Copy email address"
                    className="p-2 rounded-lg border border-white/10 bg-white/[0.04] hover:bg-white/10 text-slate-300 hover:text-white transition-colors shrink-0 cursor-pointer"
                  >
                    {copiedField === 'email' ? (
                      <Check className="w-4 h-4 text-emerald-400" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                </div>

                {/* Phone */}
                <div className="rounded-xl border border-white/8 bg-white/[0.03] p-4 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-10 h-10 rounded-lg bg-violet-500/12 border border-violet-400/25 flex items-center justify-center text-violet-300 shrink-0">
                      <Phone className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-[10px] font-mono uppercase tracking-wider text-slate-400">
                        Phone
                      </div>
                      <a
                        href={`tel:${personalData.phone.replace(/\s+/g, '')}`}
                        className="text-xs sm:text-sm font-mono text-white hover:text-violet-300 transition-colors"
                      >
                        {personalData.phone}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy(personalData.phone, 'phone')}
                    aria-label="Copy phone number"
                    className="p-2 rounded-lg border border-white/10 bg-white/[0.04] hover:bg-white/10 text-slate-300 hover:text-white transition-colors shrink-0 cursor-pointer"
                  >
                    {copiedField === 'phone' ? (
                      <Check className="w-4 h-4 text-emerald-400" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                </div>

                {/* Location */}
                <div className="rounded-xl border border-white/8 bg-white/[0.03] p-4 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-emerald-500/12 border border-emerald-400/25 flex items-center justify-center text-emerald-300 shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[10px] font-mono uppercase tracking-wider text-slate-400">
                      Location
                    </div>
                    <div className="text-xs sm:text-sm font-mono text-white">
                      {personalData.location}
                    </div>
                  </div>
                </div>
              </div>

              {/* Verified Social Profiles */}
              <div className="mt-6 pt-5 border-t border-white/10">
                <div className="text-[11px] font-mono uppercase tracking-wider text-slate-400 mb-3">
                  Profiles
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <a
                    href={personalData.links.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] hover:border-cyan-400/45 hover:bg-cyan-500/10 py-2.5 text-xs font-mono text-slate-200 hover:text-cyan-200 transition-colors"
                  >
                    <LinkedinIcon className="w-4 h-4" />
                    <span>LinkedIn</span>
                    <ExternalLink className="w-3 h-3 opacity-60" />
                  </a>
                  <a
                    href={personalData.links.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] hover:border-violet-400/45 hover:bg-violet-500/10 py-2.5 text-xs font-mono text-slate-200 hover:text-violet-200 transition-colors"
                  >
                    <GithubIcon className="w-4 h-4" />
                    <span>GitHub</span>
                    <ExternalLink className="w-3 h-3 opacity-60" />
                  </a>
                </div>
              </div>
            </SpotlightCard>

            <SpotlightCard className="p-5 flex items-start gap-3 border-cyan-400/25">
              <span className="relative flex h-2.5 w-2.5 mt-1 shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-400" />
              </span>
              <p className="text-xs font-mono text-slate-300 leading-relaxed">
                {personalData.status} — AI workshops, curriculum design, and full-stack collaborations.
              </p>
            </SpotlightCard>
          </motion.div>

          {/* Right Column: Validated Honest Email Composer */}
          <motion.div
            initial={{ opacity: 0.9, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.01 }}
            transition={{ duration: 0.32 }}
            className="lg:col-span-7"
          >
            <SpotlightCard glass beam className="p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-6">
                <h3 className="text-xl font-bold text-white">Compose a Message</h3>
                <span className="text-[10px] font-mono uppercase tracking-wider px-2.5 py-1 rounded-md border border-white/10 bg-white/[0.04] text-slate-300">
                  Opens Your Email App
                </span>
              </div>

              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-[11px] font-mono uppercase tracking-wider text-slate-400 mb-1.5"
                    >
                      Your Name *
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      autoComplete="name"
                      value={formData.name}
                      onChange={(e) => {
                        setFormData({ ...formData, name: e.target.value });
                        if (errors.name) setErrors({ ...errors, name: '' });
                      }}
                      aria-invalid={Boolean(errors.name)}
                      placeholder="Your full name"
                      className="w-full px-4 py-3 rounded-xl bg-[#080B14]/80 border border-white/10 text-sm text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none transition-colors"
                    />
                    {errors.name && (
                      <p className="mt-1 text-xs text-rose-400 font-mono">{errors.name}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-[11px] font-mono uppercase tracking-wider text-slate-400 mb-1.5"
                    >
                      Email Address *
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      value={formData.email}
                      onChange={(e) => {
                        setFormData({ ...formData, email: e.target.value });
                        if (errors.email) setErrors({ ...errors, email: '' });
                      }}
                      aria-invalid={Boolean(errors.email)}
                      placeholder="you@example.com"
                      className="w-full px-4 py-3 rounded-xl bg-[#080B14]/80 border border-white/10 text-sm text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none transition-colors"
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs text-rose-400 font-mono">{errors.email}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-[11px] font-mono uppercase tracking-wider text-slate-400 mb-1.5"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    placeholder="AI Workshop / Curriculum Consulting / Web Project"
                    className="w-full px-4 py-3 rounded-xl bg-[#080B14]/80 border border-white/10 text-sm text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-[11px] font-mono uppercase tracking-wider text-slate-400 mb-1.5"
                  >
                    Message *
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    required
                    value={formData.message}
                    onChange={(e) => {
                      setFormData({ ...formData, message: e.target.value });
                      if (errors.message) setErrors({ ...errors, message: '' });
                    }}
                    aria-invalid={Boolean(errors.message)}
                    placeholder="Share your goals, timeline, or workshop requirements..."
                    className="w-full px-4 py-3 rounded-xl bg-[#080B14]/80 border border-white/10 text-sm text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none transition-colors resize-none"
                  />
                  {errors.message && (
                    <p className="mt-1 text-xs text-rose-400 font-mono">{errors.message}</p>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <MagneticButton className="flex-1 min-w-[200px]">
                    <button
                      type="submit"
                      className="btn-sheen w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500 px-6 py-3.5 text-sm font-semibold text-slate-950 shadow-[0_12px_34px_-10px_rgba(34,211,238,0.5)] cursor-pointer hover:brightness-105 transition-all"
                    >
                      <Send className="w-4 h-4" />
                      <span>Open in Email App</span>
                    </button>
                  </MagneticButton>

                  <button
                    type="button"
                    onClick={handleCopyDraft}
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/12 bg-white/[0.04] hover:bg-white/10 px-5 py-3.5 text-xs font-mono text-slate-200 hover:text-white transition-colors cursor-pointer"
                  >
                    {copiedField === 'draft' ? (
                      <>
                        <Check className="w-4 h-4 text-emerald-400" />
                        <span>Draft Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" />
                        <span>Copy Draft</span>
                      </>
                    )}
                  </button>
                </div>

                {statusMessage ? (
                  <p
                    role="status"
                    aria-live="polite"
                    className="rounded-xl border border-cyan-400/25 bg-cyan-950/25 px-4 py-3 text-xs font-mono text-cyan-200 leading-relaxed"
                  >
                    {statusMessage}
                  </p>
                ) : (
                  <p className="text-[11px] font-mono text-slate-500 text-center">
                    No third-party data storage — drafts route directly to {personalData.email}.
                  </p>
                )}
              </form>
            </SpotlightCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
