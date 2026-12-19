import { FormEvent, useState } from 'react';
import { Check, Mail, MapPin, MessageCircle, Phone, Clock, ExternalLink } from 'lucide-react';
import { BRAND_INFO, SIZE_GUIDE, SizeGuideKey } from '../data/catalog';
import { SafeImage } from './SafeImage';

const GUIDE_TABS: SizeGuideKey[] = ['Panjabi', 'T-Shirts', 'Polo Tees'];

export function SizeAndContactSection() {
  const [activeTab, setActiveTab] = useState<SizeGuideKey>('Panjabi');
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [topic, setTopic] = useState('Sizing & Product Inquiry');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState<{
    name: string;
    contact: string;
    topic: string;
    message: string;
  } | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedContact = contact.trim();
    const trimmedMessage = message.trim();

    if (trimmedName.length < 2) {
      setError('Please enter your full name.');
      return;
    }
    const isValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedContact);
    const isValidPhone = /^(?:\+?88)?01[3-9]\d{8}$/.test(
      trimmedContact.replace(/[\s-]/g, '')
    );
    if (!isValidEmail && !isValidPhone) {
      setError('Please enter a valid Bangladesh phone number or email address.');
      return;
    }
    if (trimmedMessage.length < 8) {
      setError('Please include a brief message so we can assist you.');
      return;
    }

    setError('');
    setSubmitted({
      name: trimmedName,
      contact: trimmedContact,
      topic,
      message: trimmedMessage,
    });
    setName('');
    setContact('');
    setMessage('');
  };

  const whatsappInquiryUrl = submitted
    ? `${BRAND_INFO.whatsappUrl}?text=${encodeURIComponent(
        `Hello FAR'S,\nName: ${submitted.name}\nContact: ${submitted.contact}\nTopic: ${submitted.topic}\nMessage: ${submitted.message}`
      )}`
    : BRAND_INFO.whatsappUrl;

  return (
    <section className="bg-alabaster py-20 lg:py-28">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        {/* Size Guide block */}
        <div id="size-guide" className="scroll-mt-24 border-b border-stone-line pb-20">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-lg">
              <p className="text-xs font-medium tracking-[0.12em] text-gold-dark">
                Fit Reference · Measured in Inches
              </p>
              <h2 className="mt-2 font-display text-[clamp(2rem,3.4vw,2.75rem)] font-medium leading-[1.1] text-ink">
                Garment Size Guide
              </h2>
              <p className="mt-3 text-sm leading-[1.65] text-ink-muted">
                Compare against a garment you already wear comfortably. If you sit between
                sizes, we recommend choosing the larger fit for easy movement.
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Select garment category for sizing"
              className="flex flex-wrap items-center gap-1 rounded-sm border border-stone-line bg-stone-surface p-1 self-start lg:self-auto"
            >
              {GUIDE_TABS.map((tab) => {
                const isActive = activeTab === tab;
                return (
                  <button
                    key={tab}
                    role="tab"
                    type="button"
                    aria-selected={isActive}
                    onClick={() => setActiveTab(tab)}
                    className={`min-h-[38px] rounded-sm px-4 py-1.5 text-xs font-semibold tracking-[0.04em] whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-obsidian text-white'
                        : 'text-ink-muted hover:text-ink'
                    }`}
                  >
                    {tab}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="overflow-x-auto border border-stone-line bg-white lg:col-span-8">
              <table className="w-full min-w-[480px] text-left text-sm">
                <thead className="border-b border-stone-line bg-stone-surface text-xs text-ink-muted">
                  <tr>
                    <th className="px-6 py-3.5 font-semibold tracking-[0.04em]">Size</th>
                    <th className="px-6 py-3.5 font-semibold tracking-[0.04em]">Chest (Round)</th>
                    <th className="px-6 py-3.5 font-semibold tracking-[0.04em]">Body Length</th>
                    <th className="px-6 py-3.5 font-semibold tracking-[0.04em]">Shoulder</th>
                    <th className="px-6 py-3.5 font-semibold tracking-[0.04em]">Sleeve Length</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-line/80 text-ink tabular-nums">
                  {SIZE_GUIDE[activeTab].map((row) => (
                    <tr
                      key={row.size}
                      className="transition-colors hover:bg-alabaster/70"
                    >
                      <td className="px-6 py-4 font-semibold">{row.size}</td>
                      <td className="px-6 py-4">{row.chest}</td>
                      <td className="px-6 py-4">{row.length}</td>
                      <td className="px-6 py-4">{row.shoulder}</td>
                      <td className="px-6 py-4">{row.sleeve}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="flex flex-col items-center justify-center border border-stone-line bg-stone-surface p-6 text-center lg:col-span-4">
              <SafeImage
                src={BRAND_INFO.foldedStackImage}
                alt="Neatly folded stack of FAR'S cotton garments"
                className="h-48 w-auto object-contain"
              />
              <p className="mt-3 text-xs font-medium text-ink">
                Consistent sizing across cotton &amp; jersey lines
              </p>
              <p className="mt-1 text-[11px] text-ink-muted">
                Standard tolerance: ±0.5 inch
              </p>
            </div>
          </div>
        </div>

        {/* Direct Contact & Inquiry section */}
        <div
          id="contact"
          className="scroll-mt-24 pt-20 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16"
        >
          {/* Verified contact details */}
          <div className="lg:col-span-5">
            <p className="text-xs font-medium tracking-[0.12em] text-gold-dark">
              Direct Support · North Badda
            </p>
            <h2 className="mt-2 font-display text-[clamp(2rem,3.4vw,2.75rem)] font-medium leading-[1.1] text-ink">
              Speak with FAR'S directly.
            </h2>
            <p className="mt-4 text-sm leading-[1.7] text-ink-muted">
              Questions on sizing, bulk or festive orders, delivery timelines, or current
              availability? Reach our team directly by phone, WhatsApp, email, or our
              official Facebook page.
            </p>

            <dl className="mt-8 divide-y divide-stone-line border-y border-stone-line text-sm">
              <div className="flex items-start gap-4 py-4">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark" aria-hidden="true" />
                <div>
                  <dt className="text-xs font-semibold text-ink-muted">Location</dt>
                  <dd className="mt-0.5 font-medium text-ink">{BRAND_INFO.location}</dd>
                </div>
              </div>

              <div className="flex items-start gap-4 py-4">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark" aria-hidden="true" />
                <div>
                  <dt className="text-xs font-semibold text-ink-muted">Phone & WhatsApp</dt>
                  <dd className="mt-0.5">
                    <a
                      href={`tel:+${BRAND_INFO.phoneRaw}`}
                      className="font-medium text-ink tabular-nums transition-colors hover:text-gold-dark"
                    >
                      {BRAND_INFO.phoneDisplay}
                    </a>
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-4 py-4">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark" aria-hidden="true" />
                <div>
                  <dt className="text-xs font-semibold text-ink-muted">Email</dt>
                  <dd className="mt-0.5">
                    <a
                      href={`mailto:${BRAND_INFO.email}`}
                      className="font-medium text-ink transition-colors hover:text-gold-dark"
                    >
                      {BRAND_INFO.email}
                    </a>
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-4 py-4">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark" aria-hidden="true" />
                <div>
                  <dt className="text-xs font-semibold text-ink-muted">Availability</dt>
                  <dd className="mt-0.5 font-medium text-ink">{BRAND_INFO.hours}</dd>
                </div>
              </div>
            </dl>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <a
                href={BRAND_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-sm bg-obsidian px-5 py-2.5 text-xs font-semibold tracking-[0.04em] text-white whitespace-nowrap shrink-0 transition-colors hover:bg-gold-dark"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Chat on WhatsApp</span>
              </a>

              <a
                href={BRAND_INFO.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-sm border border-stone-line bg-white px-5 py-2.5 text-xs font-semibold tracking-[0.04em] text-ink whitespace-nowrap shrink-0 transition-colors hover:border-obsidian"
              >
                <span>Facebook Page</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Validated inquiry form */}
          <div className="border border-stone-line bg-white p-6 sm:p-8 lg:col-span-7">
            {submitted ? (
              <div className="flex h-full flex-col items-start justify-center py-8">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-obsidian text-gold-light">
                  <Check className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-5 font-display text-2xl font-semibold text-ink">
                  Message ready for our team
                </h3>
                <p className="mt-2 max-w-md text-sm leading-[1.65] text-ink-muted">
                  Thank you, <span className="font-semibold text-ink">{submitted.name}</span>.
                  For the fastest reply from North Badda, forward your inquiry directly to
                  our WhatsApp line below or submit another note.
                </p>

                <div className="mt-6 w-full border-t border-stone-line pt-5 text-xs text-ink-muted">
                  <p>
                    <strong className="text-ink">Topic:</strong> {submitted.topic}
                  </p>
                  <p className="mt-1">
                    <strong className="text-ink">Reply to:</strong> {submitted.contact}
                  </p>
                  <p className="mt-2 leading-relaxed">{submitted.message}</p>
                </div>

                <div className="mt-7 flex flex-wrap items-center gap-4">
                  <a
                    href={whatsappInquiryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-sm bg-obsidian px-6 py-2.5 text-xs font-semibold tracking-[0.04em] text-white transition-colors hover:bg-gold-dark"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>Send via WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setSubmitted(null)}
                    className="min-h-[44px] border-b border-ink/30 px-1 text-xs font-semibold text-ink transition-colors hover:border-gold-dark hover:text-gold-dark cursor-pointer"
                  >
                    Send Another Message
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div>
                  <h3 className="font-display text-2xl font-semibold text-ink">
                    Send an Inquiry
                  </h3>
                  <p className="mt-1 text-xs text-ink-muted">
                    Ask about sizing, delivery charges, or upcoming seasonal drops.
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="inquiry-name"
                      className="block text-xs font-semibold text-ink"
                    >
                      Full Name
                    </label>
                    <input
                      id="inquiry-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Rafiq Ahmed"
                      className="mt-2 w-full rounded-sm border border-stone-line bg-alabaster/50 px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted/60 focus:border-obsidian focus:bg-white"
                      required
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="inquiry-contact"
                      className="block text-xs font-semibold text-ink"
                    >
                      Phone or Email
                    </label>
                    <input
                      id="inquiry-contact"
                      type="text"
                      value={contact}
                      onChange={(e) => setContact(e.target.value)}
                      placeholder="01XXXXXXXXX or email"
                      className="mt-2 w-full rounded-sm border border-stone-line bg-alabaster/50 px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted/60 focus:border-obsidian focus:bg-white"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="inquiry-topic"
                    className="block text-xs font-semibold text-ink"
                  >
                    Subject
                  </label>
                  <select
                    id="inquiry-topic"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="mt-2 w-full rounded-sm border border-stone-line bg-alabaster/50 px-3.5 py-2.5 text-sm text-ink focus:border-obsidian focus:bg-white"
                  >
                    <option>Sizing &amp; Product Inquiry</option>
                    <option>Order Status &amp; Delivery</option>
                    <option>Bulk or Corporate Order</option>
                    <option>General Feedback</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="inquiry-message"
                    className="block text-xs font-semibold text-ink"
                  >
                    Message
                  </label>
                  <textarea
                    id="inquiry-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us what garment, size, or question we can help with..."
                    className="mt-2 w-full resize-none rounded-sm border border-stone-line bg-alabaster/50 px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted/60 focus:border-obsidian focus:bg-white"
                    required
                  />
                </div>

                {error && (
                  <p role="alert" className="text-xs font-medium text-[#9B2C2C]">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  className="inline-flex min-h-[46px] items-center justify-center rounded-sm bg-obsidian px-7 py-3 text-sm font-semibold tracking-[0.03em] text-white transition-colors duration-200 hover:bg-gold-dark cursor-pointer"
                >
                  Prepare Inquiry
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Official WhatsApp QR Banner */}
        <div className="mt-14 border border-stone-line bg-obsidian p-4 sm:p-6">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <a
              href={BRAND_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full overflow-hidden border border-white/10 bg-black lg:max-w-3xl"
              aria-label="Open FAR'S WhatsApp chat or scan QR code"
            >
              <SafeImage
                src={BRAND_INFO.whatsappBannerImage}
                alt="FAR'S official WhatsApp QR code banner for 01973649199 and farscollectionbd@gmail.com"
                fallbackTone="dark"
                fallbackTitle="WhatsApp · 01973649199"
                className="w-full object-contain"
              />
            </a>
            <div className="max-w-sm px-2 text-white lg:px-4">
              <p className="text-xs font-medium tracking-[0.12em] text-gold-light">
                Scan to Order
              </p>
              <h3 className="mt-2 font-display text-2xl font-medium text-white">
                Reach us instantly on WhatsApp.
              </h3>
              <p className="mt-2 text-xs leading-[1.65] text-white/70">
                Scan the QR code from your phone or tap the button below to confirm sizes,
                ask about delivery, or share your cart summary directly with our Dhaka team.
              </p>
              <a
                href={BRAND_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex min-h-[44px] items-center gap-2 rounded-sm bg-gold-light px-6 py-2.5 text-xs font-semibold tracking-[0.04em] text-obsidian transition-colors hover:bg-[#E2C27A]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Open WhatsApp ({BRAND_INFO.phoneDisplay})</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
