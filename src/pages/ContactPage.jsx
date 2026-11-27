import { useState } from 'react';
import { useLocation } from 'react-router-dom';
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { usePageMeta } from '../utils/seo';
import { STUDIO_CONTACT } from '../data/company';
import Reveal from '../components/Reveal';

const PROJECT_TYPES = [
  'Residential Architecture',
  'Commercial Architecture',
  'Interior Design',
  'Exterior Design',
  'Landscape Architecture',
  '3D Visualization',
  'Construction Supervision',
];

const INITIAL_FORM = {
  fullName: '',
  email: '',
  phone: '',
  projectType: 'Residential Architecture',
  message: '',
};

export default function ContactPage() {
  usePageMeta(
    'Contact Us',
    'Start your luxury architecture, interior, or exterior project with OBSIDIAN Architecture Studio. Contact our Zürich, New York, or Milan ateliers.'
  );

  const location = useLocation();
  const preselectedType =
    location.state?.projectType && PROJECT_TYPES.includes(location.state.projectType)
      ? location.state.projectType
      : INITIAL_FORM.projectType;

  const [formData, setFormData] = useState({
    ...INITIAL_FORM,
    projectType: preselectedType,
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const validate = (data) => {
    const nextErrors = {};
    if (!data.fullName.trim() || data.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    if (!data.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) {
      nextErrors.email = 'Please provide a valid email address.';
    }
    if (!data.phone.trim() || data.phone.replace(/[^\d+]/g, '').length < 7) {
      nextErrors.phone = 'Please enter a valid contact phone number.';
    }
    if (!data.projectType) {
      nextErrors.projectType = 'Please select a project type.';
    }
    if (!data.message.trim() || data.message.trim().length < 15) {
      nextErrors.message = 'Please share a brief overview of your project (at least 15 characters).';
    }
    return nextErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
      setFormData(INITIAL_FORM);
    }, 900);
  };

  return (
    <div className="pt-28 lg:pt-36">
      {/* Header */}
      <section className="border-b border-obsidian-border pb-20">
        <div className="container-luxury">
          <span className="section-eyebrow mb-4">Contact Us</span>
          <h1 className="heading-display max-w-4xl text-4xl leading-[1.1] sm:text-5xl lg:text-6xl">
            Let Us Shape Your <span className="italic text-gold">Next Landmark.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-ivory-muted sm:text-lg">
            Share the contours of your vision. A senior partner will personally review your inquiry
            and respond within one business day.
          </p>
        </div>
      </section>

      {/* Form & Direct Contact Details */}
      <section className="py-20 lg:py-28">
        <div className="container-luxury grid gap-14 lg:grid-cols-12">
          {/* Contact Form */}
          <Reveal className="lg:col-span-7">
            <div className="border border-obsidian-border bg-obsidian-light p-8 sm:p-12">
              <h2 className="heading-display text-2xl sm:text-3xl">Project Inquiry Form</h2>
              <p className="mt-2 text-sm text-ivory-muted">
                All consultations and project details are held in strict confidence.
              </p>

              {submitted ? (
                <div
                  role="status"
                  className="mt-8 border border-gold/50 bg-obsidian p-8 text-center animate-fade-in"
                >
                  <CheckCircle2 className="mx-auto h-10 w-10 text-gold" strokeWidth={1.5} />
                  <h3 className="mt-4 font-serif text-2xl text-ivory">
                    Thank You for Your Inquiry
                  </h3>
                  <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-ivory-muted">
                    Your commission request has been received by our Zürich atelier. A principal
                    architect will reach out within 24 hours to arrange a private consultation.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="btn-outline-gold mt-7"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-6">
                  <div className="grid gap-6 sm:grid-cols-2">
                    {/* Full Name */}
                    <div>
                      <label
                        htmlFor="fullName"
                        className="mb-2 block text-xs uppercase tracking-editorial text-ivory-soft"
                      >
                        Full Name <span className="text-gold">*</span>
                      </label>
                      <input
                        id="fullName"
                        name="fullName"
                        type="text"
                        autoComplete="name"
                        value={formData.fullName}
                        onChange={handleChange}
                        placeholder="Alexander Lindqvist"
                        aria-invalid={Boolean(errors.fullName)}
                        aria-describedby={errors.fullName ? 'fullName-error' : undefined}
                        className={`w-full border bg-obsidian px-4 py-3.5 text-sm text-ivory placeholder:text-ivory-muted/50 focus:outline-none ${
                          errors.fullName
                            ? 'border-red-400 focus:border-red-400'
                            : 'border-obsidian-border focus:border-gold'
                        }`}
                      />
                      {errors.fullName && (
                        <p
                          id="fullName-error"
                          className="mt-1.5 flex items-center gap-1.5 text-xs text-red-400"
                        >
                          <AlertCircle className="h-3.5 w-3.5" />
                          {errors.fullName}
                        </p>
                      )}
                    </div>

                    {/* Email */}
                    <div>
                      <label
                        htmlFor="email"
                        className="mb-2 block text-xs uppercase tracking-editorial text-ivory-soft"
                      >
                        Email Address <span className="text-gold">*</span>
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="name@domain.com"
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'email-error' : undefined}
                        className={`w-full border bg-obsidian px-4 py-3.5 text-sm text-ivory placeholder:text-ivory-muted/50 focus:outline-none ${
                          errors.email
                            ? 'border-red-400 focus:border-red-400'
                            : 'border-obsidian-border focus:border-gold'
                        }`}
                      />
                      {errors.email && (
                        <p
                          id="email-error"
                          className="mt-1.5 flex items-center gap-1.5 text-xs text-red-400"
                        >
                          <AlertCircle className="h-3.5 w-3.5" />
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid gap-6 sm:grid-cols-2">
                    {/* Phone */}
                    <div>
                      <label
                        htmlFor="phone"
                        className="mb-2 block text-xs uppercase tracking-editorial text-ivory-soft"
                      >
                        Phone Number <span className="text-gold">*</span>
                      </label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        autoComplete="tel"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="+41 44 580 24 90"
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby={errors.phone ? 'phone-error' : undefined}
                        className={`w-full border bg-obsidian px-4 py-3.5 text-sm text-ivory placeholder:text-ivory-muted/50 focus:outline-none ${
                          errors.phone
                            ? 'border-red-400 focus:border-red-400'
                            : 'border-obsidian-border focus:border-gold'
                        }`}
                      />
                      {errors.phone && (
                        <p
                          id="phone-error"
                          className="mt-1.5 flex items-center gap-1.5 text-xs text-red-400"
                        >
                          <AlertCircle className="h-3.5 w-3.5" />
                          {errors.phone}
                        </p>
                      )}
                    </div>

                    {/* Project Type */}
                    <div>
                      <label
                        htmlFor="projectType"
                        className="mb-2 block text-xs uppercase tracking-editorial text-ivory-soft"
                      >
                        Project Type <span className="text-gold">*</span>
                      </label>
                      <select
                        id="projectType"
                        name="projectType"
                        value={formData.projectType}
                        onChange={handleChange}
                        aria-invalid={Boolean(errors.projectType)}
                        className="w-full border border-obsidian-border bg-obsidian px-4 py-3.5 text-sm text-ivory focus:border-gold focus:outline-none"
                      >
                        {PROJECT_TYPES.map((type) => (
                          <option key={type} value={type} className="bg-obsidian text-ivory">
                            {type}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Message */}
                  <div>
                    <label
                      htmlFor="message"
                      className="mb-2 block text-xs uppercase tracking-editorial text-ivory-soft"
                    >
                      Project Vision & Details <span className="text-gold">*</span>
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={5}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Tell us about your site location, approximate scale, timeline, and architectural aspirations..."
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? 'message-error' : undefined}
                      className={`w-full resize-none border bg-obsidian px-4 py-3.5 text-sm text-ivory placeholder:text-ivory-muted/50 focus:outline-none ${
                        errors.message
                          ? 'border-red-400 focus:border-red-400'
                          : 'border-obsidian-border focus:border-gold'
                      }`}
                    />
                    {errors.message && (
                      <p
                        id="message-error"
                        className="mt-1.5 flex items-center gap-1.5 text-xs text-red-400"
                      >
                        <AlertCircle className="h-3.5 w-3.5" />
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="btn-gold w-full disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
                  >
                    {submitting ? (
                      <>
                        <span className="h-4 w-4 animate-spin rounded-full border-2 border-obsidian border-t-transparent" />
                        Sending Inquiry...
                      </>
                    ) : (
                      <>
                        Send Commission Inquiry
                        <Send className="h-4 w-4" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </Reveal>

          {/* Direct Studio Info */}
          <Reveal delay={120} className="space-y-8 lg:col-span-5">
            <div className="border border-obsidian-border bg-obsidian-light p-8">
              <span className="section-eyebrow mb-4">Direct Contact</span>
              <h2 className="font-serif text-2xl text-ivory">Global Headquarters</h2>

              <ul className="mt-6 space-y-5 text-sm text-ivory-muted">
                <li className="flex items-start gap-4">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
                  <div>
                    <p className="font-medium text-ivory">Zürich Atelier</p>
                    <p className="mt-0.5">{STUDIO_CONTACT.address.street}</p>
                    <p>{STUDIO_CONTACT.address.city}</p>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
                  <div>
                    <p className="font-medium text-ivory">Telephone</p>
                    <a
                      href={`tel:${STUDIO_CONTACT.phone.replace(/\s+/g, '')}`}
                      className="mt-0.5 block transition-colors hover:text-gold"
                    >
                      {STUDIO_CONTACT.phone} (Zürich)
                    </a>
                    <a
                      href={`tel:${STUDIO_CONTACT.secondaryPhone.replace(/[^\d+]/g, '')}`}
                      className="block transition-colors hover:text-gold"
                    >
                      {STUDIO_CONTACT.secondaryPhone} (New York)
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
                  <div>
                    <p className="font-medium text-ivory">Electronic Mail</p>
                    <a
                      href={`mailto:${STUDIO_CONTACT.email}`}
                      className="mt-0.5 block transition-colors hover:text-gold"
                    >
                      {STUDIO_CONTACT.email}
                    </a>
                    <a
                      href={`mailto:${STUDIO_CONTACT.pressEmail}`}
                      className="block transition-colors hover:text-gold"
                    >
                      {STUDIO_CONTACT.pressEmail}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
                  <div>
                    <p className="font-medium text-ivory">Atelier Hours</p>
                    <p className="mt-0.5">{STUDIO_CONTACT.hours}</p>
                  </div>
                </li>
              </ul>
            </div>

            {/* Social Media Links */}
            <div className="border border-obsidian-border bg-obsidian-light p-8">
              <h3 className="text-xs font-medium uppercase tracking-editorial text-gold">
                Follow OBSIDIAN
              </h3>
              <div className="mt-5 grid grid-cols-2 gap-3">
                {Object.entries(STUDIO_CONTACT.socials).map(([platform, url]) => (
                  <a
                    key={platform}
                    href={url}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-between border border-obsidian-border bg-obsidian px-4 py-3 text-xs uppercase tracking-wideplus text-ivory-soft transition-colors hover:border-gold hover:text-gold"
                  >
                    <span>{platform}</span>
                    <span className="text-gold">↗</span>
                  </a>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Google Maps Section */}
      <section className="border-t border-obsidian-border bg-obsidian-light py-20">
        <div className="container-luxury">
          <div className="mb-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="section-eyebrow mb-3">Visit the Atelier</span>
              <h2 className="heading-display text-3xl sm:text-4xl">
                {STUDIO_CONTACT.address.full}
              </h2>
            </div>
            <p className="text-xs uppercase tracking-editorial text-gold">
              47.3717° N, 8.5364° E
            </p>
          </div>

          <div className="overflow-hidden border border-obsidian-border bg-obsidian">
            <iframe
              title="OBSIDIAN Architecture Studio Zürich Location on Google Maps"
              src="https://www.google.com/maps?q=Talstrasse%2082,%208001%20Zurich,%20Switzerland&output=embed"
              width="100%"
              height="440"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="block w-full grayscale invert contrast-90 opacity-90 transition-opacity duration-500 hover:opacity-100"
            />
          </div>
        </div>
      </section>
    </div>
  );
}

