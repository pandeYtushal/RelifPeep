import React, { useState, useEffect } from 'react';
import { X, ArrowUpRight } from 'lucide-react';

const ENQUIRY_TYPES = [
  { id: 'general', label: 'General Enquiry' },
  { id: 'demo', label: 'Request a Demo' },
  { id: 'home', label: 'Residential Home' },
  { id: 'healthcare', label: 'Healthcare / Hospital' },
  { id: 'institutional', label: 'Institutional' },
  { id: 'specs', label: 'Technical Specifications' },
  { id: 'research', label: 'Research Partnership' },
];

export default function EnquireModal({ isOpen, onClose, enquiryType = 'general' }) {
  const [form, setForm] = useState({ name: '', email: '', phone: '', type: enquiryType, message: '', submitted: false });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (isOpen) {
      setForm({ name: '', email: '', phone: '', type: enquiryType, message: '', submitted: false });
      setErrors({});
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [isOpen, enquiryType]);

  useEffect(() => {
    const handler = e => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [onClose]);

  const validate = () => {
    const newErrors = {};
    if (!form.name || !form.name.trim()) {
      newErrors.name = 'Full Name is required.';
    }
    if (!form.email || !form.email.trim()) {
      newErrors.email = 'Email address is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      newErrors.email = 'Please enter a valid email address.';
    }
    if (!form.message || !form.message.trim()) {
      newErrors.message = 'Please enter your message or requirements.';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = e => {
    e.preventDefault();
    if (validate()) {
      setForm(prev => ({ ...prev, submitted: true }));
    }
  };

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="enquire-modal-title"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 200,
        display: 'flex',
        alignItems: 'flex-start',
        justifyContent: 'flex-end',
      }}
    >
      {/* Backdrop */}
      <div
        onClick={onClose}
        style={{
          position: 'absolute',
          inset: 0,
          backgroundColor: 'rgba(23,24,23,0.5)',
          backdropFilter: 'blur(2px)',
        }}
        aria-hidden="true"
      />

      {/* Panel */}
      <div
        style={{
          position: 'relative',
          backgroundColor: '#F7F6F2',
          width: '100%',
          maxWidth: 480,
          height: '100vh',
          overflowY: 'auto',
          borderLeft: '1px solid #D9D8D2',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        {/* Header */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '1.5rem 2rem',
            borderBottom: '1px solid #D9D8D2',
            position: 'sticky',
            top: 0,
            backgroundColor: '#F7F6F2',
            zIndex: 1,
          }}
        >
          <h2 id="enquire-modal-title" style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: '1.25rem', color: '#171817' }}>
            Enquiry
          </h2>
          <button
            onClick={onClose}
            aria-label="Close enquiry form"
            style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#6F746E', padding: '0.25rem' }}
          >
            <X size={18} />
          </button>
        </div>

        {/* Body */}
        <div style={{ padding: '2rem', flex: 1 }}>
          {form.submitted ? (
            <div style={{ paddingTop: '2rem' }}>
              <p className="text-label" style={{ color: '#526B59', marginBottom: '1.5rem' }}>
                Received
              </p>
              <h3
                style={{
                  fontFamily: "'Instrument Serif', Georgia, serif",
                  fontSize: '1.75rem',
                  color: '#171817',
                  marginBottom: '1rem',
                  lineHeight: 1.2,
                }}
              >
                Thank you, {form.name.split(' ')[0]}.
              </h3>
              <p style={{ fontSize: '0.9375rem', color: '#6F746E', lineHeight: 1.75 }}>
                We will be in touch shortly. In the meantime, feel free to explore the product and engineering documentation.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              {/* Error Summary Banner */}
              {Object.keys(errors).length > 0 && (
                <div style={{ backgroundColor: '#FEF2F2', border: '1px solid #FCA5A5', padding: '0.75rem 1rem', borderRadius: '2px' }}>
                  <p style={{ fontSize: '0.75rem', fontWeight: 600, color: '#B91C1C', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                    Please complete all required fields
                  </p>
                </div>
              )}

              {/* Enquiry type */}
              <div>
                <label
                  htmlFor="enquiry-type"
                  className="text-label"
                  style={{ display: 'block', color: '#171817', fontWeight: 600, marginBottom: '0.75rem' }}
                >
                  Enquiry Type
                </label>
                <select
                  id="enquiry-type"
                  value={form.type}
                  onChange={e => setForm(prev => ({ ...prev, type: e.target.value }))}
                  style={{
                    width: '100%',
                    padding: '0.75rem 1rem',
                    border: '1px solid #D9D8D2',
                    backgroundColor: '#FFFFFF',
                    color: '#171817',
                    fontSize: '0.875rem',
                    fontFamily: "'Inter', system-ui, sans-serif",
                    cursor: 'pointer',
                    appearance: 'none',
                    outline: 'none',
                  }}
                >
                  {ENQUIRY_TYPES.map(({ id, label }) => (
                    <option key={id} value={id}>{label}</option>
                  ))}
                </select>
              </div>

              {/* Name */}
              <div>
                <label htmlFor="enquiry-name" className="text-label" style={{ display: 'block', color: '#171817', fontWeight: 600, marginBottom: '0.75rem' }}>
                  Full Name <span style={{ color: '#DC2626' }}>*</span>
                </label>
                <input
                  id="enquiry-name"
                  type="text"
                  value={form.name}
                  onChange={e => {
                    setForm(prev => ({ ...prev, name: e.target.value }));
                    if (errors.name) setErrors(prev => ({ ...prev, name: null }));
                  }}
                  placeholder="Your full name"
                  style={{
                    width: '100%',
                    padding: '0.75rem 1rem',
                    border: errors.name ? '1px solid #DC2626' : '1px solid #D9D8D2',
                    backgroundColor: errors.name ? '#FEF2F2' : '#FFFFFF',
                    color: '#171817',
                    fontSize: '0.875rem',
                    fontFamily: "'Inter', system-ui, sans-serif",
                    outline: 'none',
                  }}
                  onFocus={e => e.target.style.borderColor = errors.name ? '#DC2626' : '#171817'}
                  onBlur={e => e.target.style.borderColor = errors.name ? '#DC2626' : '#D9D8D2'}
                />
                {errors.name && (
                  <p style={{ color: '#DC2626', fontSize: '0.75rem', marginTop: '0.375rem', fontWeight: 500 }}>
                    {errors.name}
                  </p>
                )}
              </div>

              {/* Email */}
              <div>
                <label htmlFor="enquiry-email" className="text-label" style={{ display: 'block', color: '#171817', fontWeight: 600, marginBottom: '0.75rem' }}>
                  Email Address <span style={{ color: '#DC2626' }}>*</span>
                </label>
                <input
                  id="enquiry-email"
                  type="email"
                  value={form.email}
                  onChange={e => {
                    setForm(prev => ({ ...prev, email: e.target.value }));
                    if (errors.email) setErrors(prev => ({ ...prev, email: null }));
                  }}
                  placeholder="your@email.com"
                  style={{
                    width: '100%',
                    padding: '0.75rem 1rem',
                    border: errors.email ? '1px solid #DC2626' : '1px solid #D9D8D2',
                    backgroundColor: errors.email ? '#FEF2F2' : '#FFFFFF',
                    color: '#171817',
                    fontSize: '0.875rem',
                    fontFamily: "'Inter', system-ui, sans-serif",
                    outline: 'none',
                  }}
                  onFocus={e => e.target.style.borderColor = errors.email ? '#DC2626' : '#171817'}
                  onBlur={e => e.target.style.borderColor = errors.email ? '#DC2626' : '#D9D8D2'}
                />
                {errors.email && (
                  <p style={{ color: '#DC2626', fontSize: '0.75rem', marginTop: '0.375rem', fontWeight: 500 }}>
                    {errors.email}
                  </p>
                )}
              </div>

              {/* Phone */}
              <div>
                <label htmlFor="enquiry-phone" className="text-label" style={{ display: 'block', color: '#171817', fontWeight: 600, marginBottom: '0.75rem' }}>
                  Phone <span style={{ fontWeight: 400, textTransform: 'none', letterSpacing: 0, color: '#6F746E' }}>(optional)</span>
                </label>
                <input
                  id="enquiry-phone"
                  type="tel"
                  value={form.phone}
                  onChange={e => setForm(prev => ({ ...prev, phone: e.target.value }))}
                  placeholder="+91 00000 00000"
                  style={{
                    width: '100%',
                    padding: '0.75rem 1rem',
                    border: '1px solid #D9D8D2',
                    backgroundColor: '#FFFFFF',
                    color: '#171817',
                    fontSize: '0.875rem',
                    fontFamily: "'Inter', system-ui, sans-serif",
                    outline: 'none',
                  }}
                  onFocus={e => e.target.style.borderColor = '#171817'}
                  onBlur={e => e.target.style.borderColor = '#D9D8D2'}
                />
              </div>

              {/* Message */}
              <div>
                <label htmlFor="enquiry-message" className="text-label" style={{ display: 'block', color: '#171817', fontWeight: 600, marginBottom: '0.75rem' }}>
                  Message <span style={{ color: '#DC2626' }}>*</span>
                </label>
                <textarea
                  id="enquiry-message"
                  rows={4}
                  value={form.message}
                  onChange={e => {
                    setForm(prev => ({ ...prev, message: e.target.value }));
                    if (errors.message) setErrors(prev => ({ ...prev, message: null }));
                  }}
                  placeholder="Tell us about your requirements..."
                  style={{
                    width: '100%',
                    padding: '0.75rem 1rem',
                    border: errors.message ? '1px solid #DC2626' : '1px solid #D9D8D2',
                    backgroundColor: errors.message ? '#FEF2F2' : '#FFFFFF',
                    color: '#171817',
                    fontSize: '0.875rem',
                    fontFamily: "'Inter', system-ui, sans-serif",
                    resize: 'vertical',
                    outline: 'none',
                  }}
                  onFocus={e => e.target.style.borderColor = errors.message ? '#DC2626' : '#171817'}
                  onBlur={e => e.target.style.borderColor = errors.message ? '#DC2626' : '#D9D8D2'}
                />
                {errors.message && (
                  <p style={{ color: '#DC2626', fontSize: '0.75rem', marginTop: '0.375rem', fontWeight: 500 }}>
                    {errors.message}
                  </p>
                )}
              </div>

              <button
                type="submit"
                className="btn-primary"
                style={{ width: '100%', justifyContent: 'center', marginTop: '0.5rem' }}
              >
                Send Enquiry
                <ArrowUpRight size={14} aria-hidden />
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
