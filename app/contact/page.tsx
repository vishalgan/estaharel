"use client";

import { useState } from "react";
import Link from "next/link";
import { MapPin, Phone, Mail, Send, CheckCircle } from "lucide-react";

export default function ContactPage() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormState((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate submission
    await new Promise((r) => setTimeout(r, 1200));
    setLoading(false);
    setSubmitted(true);
  };

  const contactDetails = [
    {
      icon: MapPin,
      label: "Our Office",
      lines: [
        "KM 17 East-West Road (PHC-Eket Section)",
        "Eteo-Eleme, Port Harcourt",
        "Rivers State, Nigeria",
      ],
    },
    {
      icon: Phone,
      label: "Phone Numbers",
      lines: ["+234 803 310 6087", "+234 805 808 8080"],
    },
    {
      icon: Mail,
      label: "Email Address",
      lines: ["ojogbofranklin@gmail.com"],
    },
  ];

  return (
    <>
      {/* Hero */}
      <section className="relative bg-navy-800 pt-36 pb-24 overflow-hidden">
        <div className="absolute inset-0 bg-hero-pattern" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-teal-400 text-sm mb-8 hover:text-teal-300 transition-colors"
          >
            ← Back to Home
          </Link>
          <div className="inline-flex items-center gap-2 bg-teal-500/15 border border-teal-500/30 text-teal-400 text-sm font-medium px-4 py-1.5 rounded-full mb-6">
            <Mail className="w-3.5 h-3.5" />
            Get in Touch
          </div>
          <h1 className="font-heading text-4xl sm:text-5xl font-bold text-white mb-5 max-w-2xl leading-tight">
            Contact Us
          </h1>
          <p className="text-white/60 text-lg max-w-xl leading-relaxed">
            Ready to discuss your project? Reach out to our team — we respond
            promptly and are happy to arrange a site consultation.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-5 gap-12">
            {/* Contact info */}
            <div className="lg:col-span-2 flex flex-col gap-6">
              {contactDetails.map((c) => (
                <div
                  key={c.label}
                  className="flex gap-4 p-6 rounded-2xl border border-gray-100 shadow-sm"
                >
                  <div className="w-10 h-10 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center flex-shrink-0">
                    <c.icon className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-1">
                      {c.label}
                    </p>
                    {c.lines.map((line) => (
                      <p key={line} className="text-navy-800 text-sm leading-relaxed">
                        {line}
                      </p>
                    ))}
                  </div>
                </div>
              ))}

              {/* Map placeholder */}
              <div className="rounded-2xl overflow-hidden border border-gray-100 shadow-sm flex-1 min-h-[240px]">
                <iframe
                  title="Estaharel Office Location"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15914.453219837247!2d7.1066!3d4.8396!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1069cd6b3b2cf095%3A0x5b8a6d47d24f77f4!2sEleme%2C%20Rivers%20State%2C%20Nigeria!5e0!3m2!1sen!2s!4v1710000000000"
                  width="100%"
                  height="100%"
                  style={{ border: 0, minHeight: "240px" }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>

            {/* Form */}
            <div className="lg:col-span-3">
              <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-8 lg:p-10">
                {submitted ? (
                  <div className="flex flex-col items-center justify-center py-16 text-center">
                    <div className="w-16 h-16 bg-teal-50 rounded-full flex items-center justify-center mb-5">
                      <CheckCircle className="w-8 h-8 text-teal-500" />
                    </div>
                    <h2 className="font-heading text-2xl font-bold text-navy-800 mb-3">
                      Message Sent!
                    </h2>
                    <p className="text-gray-500 max-w-sm">
                      Thank you for reaching out. A member of our team will get back
                      to you within 1–2 business days.
                    </p>
                    <button
                      onClick={() => {
                        setSubmitted(false);
                        setFormState({ name: "", email: "", phone: "", subject: "", message: "" });
                      }}
                      className="mt-8 text-teal-600 font-semibold text-sm hover:text-teal-700"
                    >
                      Send another message
                    </button>
                  </div>
                ) : (
                  <>
                    <h2 className="font-heading text-2xl font-bold text-navy-800 mb-2">
                      Send Us a Message
                    </h2>
                    <p className="text-gray-500 text-sm mb-8">
                      Fill in the form below and we&apos;ll be in touch shortly.
                    </p>

                    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                      <div className="grid sm:grid-cols-2 gap-5">
                        <div>
                          <label className="block text-sm font-medium text-navy-700 mb-1.5">
                            Full Name <span className="text-red-400">*</span>
                          </label>
                          <input
                            type="text"
                            name="name"
                            required
                            value={formState.name}
                            onChange={handleChange}
                            placeholder="John Okafor"
                            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-teal-400 focus:ring-2 focus:ring-teal-100 outline-none text-sm text-navy-800 placeholder-gray-400 transition-all"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-navy-700 mb-1.5">
                            Email Address <span className="text-red-400">*</span>
                          </label>
                          <input
                            type="email"
                            name="email"
                            required
                            value={formState.email}
                            onChange={handleChange}
                            placeholder="john@company.com"
                            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-teal-400 focus:ring-2 focus:ring-teal-100 outline-none text-sm text-navy-800 placeholder-gray-400 transition-all"
                          />
                        </div>
                      </div>

                      <div className="grid sm:grid-cols-2 gap-5">
                        <div>
                          <label className="block text-sm font-medium text-navy-700 mb-1.5">
                            Phone Number
                          </label>
                          <input
                            type="tel"
                            name="phone"
                            value={formState.phone}
                            onChange={handleChange}
                            placeholder="+234 800 000 0000"
                            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-teal-400 focus:ring-2 focus:ring-teal-100 outline-none text-sm text-navy-800 placeholder-gray-400 transition-all"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-navy-700 mb-1.5">
                            Service of Interest
                          </label>
                          <select
                            name="subject"
                            value={formState.subject}
                            onChange={handleChange}
                            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-teal-400 focus:ring-2 focus:ring-teal-100 outline-none text-sm text-navy-800 placeholder-gray-400 transition-all bg-white"
                          >
                            <option value="">Select a service</option>
                            <option>Waste Management</option>
                            <option>Construction & Engineering</option>
                            <option>Manpower Supply</option>
                            <option>Equipment Leasing</option>
                            <option>General Enquiry</option>
                          </select>
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-navy-700 mb-1.5">
                          Message <span className="text-red-400">*</span>
                        </label>
                        <textarea
                          name="message"
                          required
                          rows={5}
                          value={formState.message}
                          onChange={handleChange}
                          placeholder="Describe your project or enquiry..."
                          className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-teal-400 focus:ring-2 focus:ring-teal-100 outline-none text-sm text-navy-800 placeholder-gray-400 transition-all resize-none"
                        />
                      </div>

                      <button
                        type="submit"
                        disabled={loading}
                        className="btn-primary justify-center py-4 text-base disabled:opacity-70 disabled:cursor-not-allowed"
                      >
                        {loading ? (
                          <>
                            <span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                            Sending…
                          </>
                        ) : (
                          <>
                            Send Message <Send className="w-4 h-4" />
                          </>
                        )}
                      </button>
                    </form>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
