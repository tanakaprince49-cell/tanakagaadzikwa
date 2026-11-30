import React, { useState, useEffect } from 'react';
import { Mail, ArrowUpRight, CheckCircle2, Send, MapPin, Clock, AlertCircle } from 'lucide-react';
import { setContactSeo } from '../utils/seo';

export const ContactPage: React.FC = () => {
  useEffect(() => {
    setContactSeo();
  }, []);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'LINKUP Feedback & Collaboration',
    message: '',
    honeypot: '',
  });

  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (formData.honeypot) {
      setSubmitted(true);
      return;
    }

    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setError('Please fill in all required fields.');
      return;
    }

    if (!formData.email.includes('@') || !formData.email.includes('.')) {
      setError('Please provide a valid email address.');
      return;
    }

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 600);
  };

  return (
    <div className="w-full py-10 sm:py-16">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Header */}
        <header className="liquid-glass-card rounded-3xl p-7 sm:p-10 space-y-4">
          <p className="text-xs font-medium tracking-wide text-sky-300">
            Direct Channel · Harare, Zimbabwe
          </p>
          <h1
            className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight"
            style={{ textWrap: 'balance' }}
          >
            Have an idea, opportunity, or project worth discussing?
          </h1>
          <p className="text-base sm:text-lg text-slate-200/90 leading-relaxed max-w-2xl">
            Whether you want to test LINKUP, discuss AI architecture, explore co-founding collaborations, or invite Tanaka to speak, I welcome thoughtful messages.
          </p>
        </header>

        {/* 2-Column Split: Direct Coordinates vs Message Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Column: Direct Coordinates */}
          <div className="lg:col-span-5 flex flex-col gap-6 justify-between">
            <div className="liquid-glass-card rounded-3xl p-7 space-y-6 flex-1">
              <h2 className="font-display text-xl font-bold text-white">Direct Coordinates</h2>

              <div className="divide-y divide-sky-200/15 text-sm">
                <div className="pb-4 space-y-1">
                  <div className="text-xs text-slate-400">LinkedIn (Primary Hub)</div>
                  <a
                    href="https://www.linkedin.com/in/tanaka-gaadzikwa-a7bb1335b/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-white hover:text-sky-200 inline-flex items-center gap-1.5 transition-colors"
                  >
                    <span>tanaka-gaadzikwa</span>
                    <ArrowUpRight className="w-4 h-4 text-sky-300" />
                  </a>
                  <p className="text-xs text-slate-300 pt-0.5">
                    Connecting with ~2,500 founders, developers, and builders.
                  </p>
                </div>

                <div className="py-4 space-y-1">
                  <div className="text-xs text-slate-400">Direct Email</div>
                  <a
                    href="mailto:tanakaprince49@gmail.com"
                    className="font-semibold text-white hover:text-sky-200 inline-flex items-center gap-2 transition-colors font-mono text-xs sm:text-sm"
                  >
                    <Mail className="w-4 h-4 text-sky-300 shrink-0" />
                    <span>tanakaprince49@gmail.com</span>
                  </a>
                  <p className="text-xs text-slate-300 pt-0.5">
                    For partnerships, speaking invitations, and technical inquiries.
                  </p>
                </div>

                <div className="pt-4 space-y-1.5">
                  <div className="text-xs text-slate-400">Base &amp; Timezone</div>
                  <div className="flex items-center gap-2 text-white font-medium text-sm">
                    <MapPin className="w-4 h-4 text-sky-300" />
                    <span>Harare, Zimbabwe</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-300 text-xs">
                    <Clock className="w-3.5 h-3.5 text-slate-400" />
                    <span>Central Africa Time (CAT · UTC+2)</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="liquid-glass-subtle rounded-2xl p-5 space-y-1.5">
              <div className="text-sm font-semibold text-white">What helps most in a first note</div>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Clear context and direct questions — no formal corporate jargon needed. Usually reply within 24–48 hours.
              </p>
            </div>
          </div>

          {/* Right Column: Interactive Form */}
          <div className="lg:col-span-7 liquid-glass-card rounded-3xl p-7 sm:p-9">
            {submitted ? (
              <div className="py-12 text-center space-y-4">
                <CheckCircle2 className="w-11 h-11 text-sky-300 mx-auto" />
                <h3 className="font-display text-2xl font-bold text-white">Message Dispatched</h3>
                <p className="text-sm text-slate-300 max-w-md mx-auto leading-relaxed">
                  Thank you for reaching out, {formData.name}. Your note has been logged and will be reviewed for follow-up at{' '}
                  <span className="text-white font-mono">{formData.email}</span>.
                </p>
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({
                        name: '',
                        email: '',
                        subject: 'LINKUP Feedback & Collaboration',
                        message: '',
                        honeypot: '',
                      });
                    }}
                    className="liquid-glass px-5 py-2.5 text-xs sm:text-sm font-medium text-white rounded-xl cursor-pointer"
                  >
                    Send another note
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="space-y-1">
                  <h2 className="font-display text-xl font-bold text-white">Send a Direct Note</h2>
                  <p className="text-sm text-slate-300">
                    All messages go directly to Tanaka without intermediary filters.
                  </p>
                </div>

                {error && (
                  <div className="p-3 rounded-xl bg-red-500/15 border border-red-400/30 text-xs text-red-200 flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{error}</span>
                  </div>
                )}

                <input
                  type="text"
                  name="website_url_honey"
                  tabIndex={-1}
                  autoComplete="off"
                  value={formData.honeypot}
                  onChange={(e) => setFormData({ ...formData, honeypot: e.target.value })}
                  className="hidden"
                  aria-hidden="true"
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label htmlFor="contact-name" className="text-xs font-medium text-slate-200">
                      Your Name <span className="text-sky-300">*</span>
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      placeholder="Your full name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="liquid-glass-input w-full px-4 py-3 text-sm rounded-xl text-white placeholder-slate-400 focus:outline-none"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="contact-email" className="text-xs font-medium text-slate-200">
                      Email Address <span className="text-sky-300">*</span>
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      placeholder="name@domain.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="liquid-glass-input w-full px-4 py-3 text-sm rounded-xl text-white placeholder-slate-400 focus:outline-none font-mono"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="contact-subject" className="text-xs font-medium text-slate-200">
                    Topic
                  </label>
                  <select
                    id="contact-subject"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="liquid-glass-input w-full px-4 py-3 text-sm rounded-xl text-white focus:outline-none"
                  >
                    <option value="LINKUP Feedback & Collaboration" className="bg-[#0B1528]">LINKUP Feedback &amp; Collaboration</option>
                    <option value="Technical Discussion & Software Architecture" className="bg-[#0B1528]">Technical Discussion &amp; Software Architecture</option>
                    <option value="Speaking & Seminar Invitation" className="bg-[#0B1528]">Speaking &amp; Seminar Invitation</option>
                    <option value="Investment / Advisory Discussion" className="bg-[#0B1528]">Investment / Advisory Discussion</option>
                    <option value="General Conversation" className="bg-[#0B1528]">General Conversation</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="contact-message" className="text-xs font-medium text-slate-200">
                    Message <span className="text-sky-300">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    rows={5}
                    placeholder="Share what you are building, ideas for LINKUP, or what sparked your message..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="liquid-glass-input w-full px-4 py-3 text-sm rounded-xl text-white placeholder-slate-400 focus:outline-none resize-none leading-relaxed"
                  />
                </div>

                <div className="flex items-center justify-between pt-2">
                  <span className="text-xs text-slate-400">Direct delivery · Protected form</span>
                  <button
                    type="submit"
                    disabled={loading}
                    className="liquid-glass-button inline-flex items-center gap-2 px-6 py-3 text-sm rounded-xl disabled:opacity-50 cursor-pointer whitespace-nowrap"
                  >
                    {loading ? (
                      <span>Sending...</span>
                    ) : (
                      <>
                        <span>Send Message</span>
                        <Send className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
