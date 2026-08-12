import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';

const ENQUIRY_TYPES = [
  { id: 'general', label: 'General Enquiry' },
  { id: 'demo', label: 'Product Demo' },
  { id: 'home', label: 'Residential / Home' },
  { id: 'healthcare', label: 'Healthcare / Hospital' },
  { id: 'institutional', label: 'Institutional Procurement' },
  { id: 'research', label: 'Research / Clinical Partnership' },
];

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', type: 'general', message: '', submitted: false });
  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};
    if (!form.name || !form.name.trim()) {
      newErrors.name = 'Full Name is required.';
    }
    if (!form.email || !form.email.trim()) {
      newErrors.email = 'Email Address is required.';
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

  return (
    <main id="main-content" aria-label="Contact" className="pt-16">
      {/* Banner */}
      <div className="bg-[#F7F6F2] border-b border-[#D9D8D2] py-16 md:py-20">
        <div className="container-editorial">
          <p className="text-label text-[#2D4436] font-bold mb-4">
            Contact Us
          </p>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif text-[#171817] leading-tight max-w-2xl font-normal">
            Let's build better everyday products.
          </h1>
        </div>
      </div>

      {/* Main Contact Section */}
      <section
        aria-labelledby="contact-form-heading"
        className="section-padding bg-[#F7F6F2]"
      >
        <div className="container-editorial">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left Column — Contact Info */}
            <div className="lg:col-span-5">
              <h2
                id="contact-form-heading"
                className="text-3xl sm:text-4xl font-serif text-[#171817] leading-tight mb-6 font-normal"
              >
                Tell us about your requirements.
              </h2>
              <p className="text-base text-[#171817] font-medium leading-relaxed mb-10 max-w-md">
                We respond to all genuine enquiries. Whether you are a potential customer, healthcare professional, researcher or institution — we'd like to hear from you.
              </p>

              <div className="space-y-6 border-t border-[#D9D8D2] pt-6">
                <div>
                  <p className="text-label text-[#2D4436] font-bold mb-1">Email</p>
                  <a href="mailto:hello@reliefpeep.com" className="text-base text-[#171817] font-semibold hover:text-[#2D4436] transition-colors">
                    hello@reliefpeep.com
                  </a>
                </div>
                <div className="border-t border-[#D9D8D2] pt-4">
                  <p className="text-label text-[#2D4436] font-bold mb-1">Phone</p>
                  <a href="tel:+919876543210" className="text-base text-[#171817] font-semibold hover:text-[#2D4436] transition-colors">
                    +91 98765 43210
                  </a>
                </div>
                <div className="border-t border-[#D9D8D2] pt-4">
                  <p className="text-label text-[#2D4436] font-bold mb-1">Location</p>
                  <p className="text-base text-[#171817] font-semibold">India</p>
                </div>
              </div>
            </div>

            {/* Right Column — Contact Form */}
            <div className="lg:col-span-7 bg-white p-8 md:p-10 border border-[#D9D8D2] rounded-sm shadow-xs">
              {form.submitted ? (
                <div className="py-8">
                  <p className="text-label text-[#2D4436] font-bold mb-4">
                    Message Sent
                  </p>
                  <h3 className="text-3xl font-serif text-[#171817] mb-4 leading-tight">
                    Thank you, {form.name.split(' ')[0]}.
                  </h3>
                  <p className="text-base text-[#171817] font-medium leading-relaxed max-w-md">
                    We have received your enquiry and will be in touch with you shortly.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  {Object.keys(errors).length > 0 && (
                    <div className="p-3 bg-red-50 border border-red-200 rounded-xs">
                      <p className="text-xs font-bold text-red-700 uppercase tracking-wider">
                        Please complete all required fields
                      </p>
                    </div>
                  )}

                  <div>
                    <label htmlFor="contact-type" className="text-label text-[#171817] font-bold block mb-2">
                      Enquiry Type
                    </label>
                    <select
                      id="contact-type"
                      value={form.type}
                      onChange={e => setForm(prev => ({ ...prev, type: e.target.value }))}
                      className="w-full px-4 py-3 border border-[#D9D8D2] bg-[#F7F6F2] text-[#171817] text-sm focus:outline-none focus:border-[#171817] rounded-none font-medium"
                    >
                      {ENQUIRY_TYPES.map(({ id, label }) => (
                        <option key={id} value={id}>{label}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="contact-name" className="text-label text-[#171817] font-bold block mb-2">
                      Full Name <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={form.name}
                      onChange={e => {
                        setForm(prev => ({ ...prev, name: e.target.value }));
                        if (errors.name) setErrors(prev => ({ ...prev, name: null }));
                      }}
                      placeholder="Your full name"
                      className={`w-full px-4 py-3 border text-[#171817] text-sm focus:outline-none rounded-none font-medium ${
                        errors.name ? 'border-red-600 bg-red-50' : 'border-[#D9D8D2] bg-[#F7F6F2] focus:border-[#171817]'
                      }`}
                    />
                    {errors.name && <p className="text-xs text-red-600 mt-1 font-medium">{errors.name}</p>}
                  </div>

                  <div>
                    <label htmlFor="contact-email" className="text-label text-[#171817] font-bold block mb-2">
                      Email Address <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={form.email}
                      onChange={e => {
                        setForm(prev => ({ ...prev, email: e.target.value }));
                        if (errors.email) setErrors(prev => ({ ...prev, email: null }));
                      }}
                      placeholder="name@example.com"
                      className={`w-full px-4 py-3 border text-[#171817] text-sm focus:outline-none rounded-none font-medium ${
                        errors.email ? 'border-red-600 bg-red-50' : 'border-[#D9D8D2] bg-[#F7F6F2] focus:border-[#171817]'
                      }`}
                    />
                    {errors.email && <p className="text-xs text-red-600 mt-1 font-medium">{errors.email}</p>}
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="text-label text-[#171817] font-bold block mb-2">
                      Message <span className="text-red-600">*</span>
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      value={form.message}
                      onChange={e => {
                        setForm(prev => ({ ...prev, message: e.target.value }));
                        if (errors.message) setErrors(prev => ({ ...prev, message: null }));
                      }}
                      placeholder="Tell us about your requirements..."
                      className={`w-full px-4 py-3 border text-[#171817] text-sm focus:outline-none rounded-none resize-y font-medium ${
                        errors.message ? 'border-red-600 bg-red-50' : 'border-[#D9D8D2] bg-[#F7F6F2] focus:border-[#171817]'
                      }`}
                    />
                    {errors.message && <p className="text-xs text-red-600 mt-1 font-medium">{errors.message}</p>}
                  </div>

                  <button
                    type="submit"
                    className="btn-primary w-full justify-center !py-3.5"
                  >
                    Send Message
                    <ArrowUpRight size={15} aria-hidden />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
