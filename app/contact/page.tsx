'use client';

import { useState } from 'react';
import Header from '@/components/Header';
import SiteFooter from '@/components/SiteFooter';
import ScrollReveal from '@/components/ScrollReveal';

type Status = 'idle' | 'loading' | 'success' | 'error';

const SUBJECTS = [
  'General Inquiry',
  'Partnership',
  'Media & Press',
  'Careers',
  'Investor Relations',
  'Diarch Homes',
  'DiarchGo',
  'Diarch Buildcon',
  'Diarch Organic',
  'Diarch International',
  'Diarch 360',
  'Kaansara Luxury Metals',
  'Other',
];

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: 'General Inquiry', message: '' });
  const [status, setStatus] = useState<Status>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    setErrorMsg('');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || 'Something went wrong.');
      }
      setStatus('success');
      setForm({ name: '', email: '', phone: '', subject: 'General Inquiry', message: '' });
    } catch (err: unknown) {
      setStatus('error');
      setErrorMsg(err instanceof Error ? err.message : 'Something went wrong.');
    }
  };

  return (
    <>
      <ScrollReveal />
      <Header />
      <main>
        <section className="contact-hero">
          <div className="container">
            <div className="eyebrow">Contact</div>
            <h1 className="display h1">
              Get in <span className="accent">touch.</span>
            </h1>
            <p className="lede" style={{ maxWidth: '560px', marginTop: '24px' }}>
              Whether you are interested in a partnership, a business inquiry, media coverage, or
              joining our team, we would love to hear from you.
            </p>
          </div>
        </section>

        <section className="contact-body reveal">
          <div className="container contact-grid">
            <div className="contact-info">
              <div className="contact-block">
                <div className="eyebrow">Headquarters</div>
                <p>Patna, Bihar<br />India</p>
              </div>
              <div className="contact-block">
                <div className="eyebrow">Email</div>
                <p><a href="mailto:info@diarchgroup.com" className="link-text">info@diarchgroup.com</a></p>
              </div>
              <div className="contact-block">
                <div className="eyebrow">Founded</div>
                <p>EST. 2014 · BIHAR · INDIA · GLOBAL</p>
              </div>
              <div className="contact-block">
                <div className="eyebrow">Verticals</div>
                <ul className="contact-verticals">
                  <li>Diarch Homes</li>
                  <li>DiarchGo</li>
                  <li>Diarch Buildcon</li>
                  <li>Diarch Organic</li>
                  <li>Diarch International</li>
                  <li>Diarch 360</li>
                  <li>Diarch News</li>
                  <li>Diarch Entertainment</li>
                  <li>Diarch Food Court</li>
                  <li>Kaansara Luxury Metals</li>
                  <li>RCC &amp; Paints</li>
                </ul>
              </div>
            </div>

            <div className="contact-form-wrap">
              {status === 'success' ? (
                <div className="contact-success">
                  <div className="eyebrow">Message Sent</div>
                  <h2 className="display h2" style={{ marginTop: '16px' }}>
                    Thank you,<br />
                    <span className="accent">we will be in touch.</span>
                  </h2>
                  <p style={{ marginTop: '24px', color: 'var(--ink-soft)' }}>
                    Your message has been received by the Diarch Group team. We typically respond
                    within 2 to 3 business days.
                  </p>
                  <button
                    className="btn btn-ghost"
                    style={{ marginTop: '32px' }}
                    onClick={() => setStatus('idle')}
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form className="contact-form" onSubmit={handleSubmit} noValidate>
                  <div className="form-row">
                    <div className="form-field">
                      <label htmlFor="name">Full Name <span className="req">*</span></label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        value={form.name}
                        onChange={handleChange}
                        required
                        placeholder="Ranjan Kumar Ojha"
                        autoComplete="name"
                      />
                    </div>
                    <div className="form-field">
                      <label htmlFor="email">Email Address <span className="req">*</span></label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        value={form.email}
                        onChange={handleChange}
                        required
                        placeholder="you@example.com"
                        autoComplete="email"
                      />
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="form-field">
                      <label htmlFor="phone">Phone <span className="opt">(optional)</span></label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        value={form.phone}
                        onChange={handleChange}
                        placeholder="+91 98765 43210"
                        autoComplete="tel"
                      />
                    </div>
                    <div className="form-field">
                      <label htmlFor="subject">Subject</label>
                      <select
                        id="subject"
                        name="subject"
                        value={form.subject}
                        onChange={handleChange}
                      >
                        {SUBJECTS.map((s) => (
                          <option key={s} value={s}>{s}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                  <div className="form-field">
                    <label htmlFor="message">Message <span className="req">*</span></label>
                    <textarea
                      id="message"
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      required
                      rows={6}
                      placeholder="Tell us how we can help..."
                    />
                  </div>

                  {status === 'error' && (
                    <div className="form-error">{errorMsg}</div>
                  )}

                  <button
                    type="submit"
                    className="btn btn-primary"
                    disabled={status === 'loading'}
                    style={{ marginTop: '8px' }}
                  >
                    {status === 'loading' ? 'Sending…' : 'Send Message'}
                    {status !== 'loading' && (
                      <svg className="arrow" viewBox="0 0 18 10" fill="none" stroke="currentColor" strokeWidth="1.5">
                        <path d="M0 5h17M12 1l4 4-4 4" />
                      </svg>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
