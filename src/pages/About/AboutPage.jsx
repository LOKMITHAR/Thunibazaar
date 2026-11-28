import { useState } from 'react';
import {
  CheckCircle2,
  Instagram,
  MapPin,
  MessageCircle,
  Paintbrush,
  Printer,
  Send,
  UserCheck,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import WhatsAppButton from '../../components/common/WhatsAppButton';
import { useToast } from '../../context/ToastContext';
import { BRAND_ASSETS, GARMENT_ASSETS } from '../../data/assets';
import { BUSINESS_INFO } from '../../data/products';
import { buildWhatsAppLink } from '../../utils/currency';

export default function AboutPage() {
  const { showToast } = useToast();
  const [enquiry, setEnquiry] = useState({ name: '', contact: '', topic: 'Custom Order', notes: '' });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!enquiry.name.trim() || !enquiry.notes.trim()) {
      showToast('Please fill in your name and enquiry message.', 'error');
      return;
    }
    setSent(true);
    showToast('Enquiry logged in prototype. Use WhatsApp for instant response!');
  };

  return (
    <div className="py-10 sm:py-14">
      <div className="tb-container space-y-14">
        {/* Intro Hero */}
        <section className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="tb-badge bg-accentSoft text-accent">
              Tuticorin Custom Apparel Studio
            </span>
            <h1 className="mt-4 font-display text-3xl font-bold sm:text-5xl">
              Built for creators, campuses &amp; streetwear labels from Tuticorin.
            </h1>
            <p className="mt-4 text-base leading-relaxed text-textSecondary">
              <strong>{BUSINESS_INFO.brand}</strong> is a custom clothing and apparel printing
              studio maintained by <strong>{BUSINESS_INFO.owner}</strong> in{' '}
              <strong>{BUSINESS_INFO.location}</strong>. Whether it&apos;s a single personalized
              hoodie or 200 college fest tees, we pair heavyweight cotton blanks with crisp
              long-lasting prints.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <WhatsAppButton variant="accent" label="Message Aldo on WhatsApp" />
              <a
                href={BUSINESS_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="tb-btn-secondary"
              >
                <Instagram className="h-4 w-4" />
                <span>{BUSINESS_INFO.instagramHandle}</span>
              </a>
              <Link to="/custom-design" className="tb-btn-primary">
                <Paintbrush className="h-4 w-4" />
                <span>Open Design Studio</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="tb-card overflow-hidden bg-bgSurface p-6">
              <div className="flex items-center gap-4 border-b border-borderSubtle pb-5">
                <img
                  src={BRAND_ASSETS.logoBw}
                  alt="Thunibazaar Logo"
                  className="h-16 w-16 rounded-2xl border-[1.5px] border-borderStrong object-cover"
                />
                <div>
                  <h2 className="font-display text-xl font-bold">{BUSINESS_INFO.brand}</h2>
                  <p className="font-mono text-xs text-textSecondary">
                    {BUSINESS_INFO.prototypeLabel} • Custom Print Store
                  </p>
                </div>
              </div>

              <dl className="mt-5 space-y-3 text-sm">
                <div className="flex items-start gap-3">
                  <UserCheck className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                  <div>
                    <dt className="text-xs text-textSecondary">Maintained By</dt>
                    <dd className="font-semibold">{BUSINESS_INFO.owner}</dd>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                  <div>
                    <dt className="text-xs text-textSecondary">Location</dt>
                    <dd className="font-semibold">{BUSINESS_INFO.location}</dd>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                  <div>
                    <dt className="text-xs text-textSecondary">WhatsApp Studio Desk</dt>
                    <dd>
                      <a
                        href={BUSINESS_INFO.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-mono font-semibold text-accent hover:underline"
                      >
                        {BUSINESS_INFO.whatsappDisplay}
                      </a>
                    </dd>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Instagram className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                  <div>
                    <dt className="text-xs text-textSecondary">Instagram</dt>
                    <dd>
                      <a
                        href={BUSINESS_INFO.instagramUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-mono font-semibold hover:underline"
                      >
                        {BUSINESS_INFO.instagramHandle}
                      </a>
                    </dd>
                  </div>
                </div>
              </dl>
            </div>
          </div>
        </section>

        {/* Printing Services */}
        <section className="border-t-[1.5px] border-borderStrong pt-12">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="tb-badge bg-bgSecondary text-textPrimary">
                <Printer className="h-3.5 w-3.5 text-accent" />
                <span>Print Services</span>
              </span>
              <h2 className="mt-3 font-display text-3xl font-bold">What We Print &amp; Supply</h2>
            </div>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                img: GARMENT_ASSETS.tshirt.tshirt4.back,
                title: 'Oversized & Acid-Wash Tees',
                desc: 'Front, sleeve & back DTF prints on 210–240 GSM combed cotton blanks with zero minimum order.',
              },
              {
                img: GARMENT_ASSETS.hoodie.hoodie1.back,
                title: 'Fleece Hoodies & Sweatshirts',
                desc: '350–380 GSM winter-ready & college-fest outerwear supporting multi-zone racing and graphic prints.',
              },
              {
                img: GARMENT_ASSETS.polo.polo1,
                title: 'Corporate Polos & Matchday Kits',
                desc: 'Honeycomb piqué polos, sublimated sports jerseys, and perforated gym sets for clubs and teams.',
              },
            ].map((card) => (
              <div key={card.title} className="tb-card overflow-hidden">
                <img src={card.img} alt={card.title} className="aspect-[4/3] w-full object-cover" />
                <div className="p-5">
                  <h3 className="font-display text-lg font-bold">{card.title}</h3>
                  <p className="mt-2 text-sm text-textSecondary">{card.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Business Enquiry CTA & Form */}
        <section className="tb-card grid gap-8 bg-bgSurface p-6 sm:p-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <span className="tb-badge bg-accentSoft text-accent">Business Enquiry</span>
            <h2 className="mt-3 font-display text-2xl font-bold sm:text-3xl">
              Planning a custom drop or bulk batch?
            </h2>
            <p className="mt-3 text-sm text-textSecondary">
              Send your garment count, print placements, and timeline. For fastest turnaround, reach
              out directly on WhatsApp.
            </p>
            <div className="mt-6">
              <WhatsAppButton
                variant="accent"
                label="Start Bulk Enquiry on WhatsApp"
                message="Hi Thunibazaar, I'd like to enquire about custom apparel / bulk printing."
              />
            </div>
          </div>

          <div className="lg:col-span-7">
            {sent ? (
              <div className="rounded-card border-[1.5px] border-borderStrong bg-bgPrimary p-6">
                <CheckCircle2 className="h-7 w-7 text-accent" />
                <h3 className="mt-3 font-display text-xl font-bold">
                  Prototype Enquiry Recorded
                </h3>
                <p className="mt-1.5 text-sm text-textSecondary">
                  Thanks, {enquiry.name}. Since Prototype 1 runs without a backend server, click
                  below to forward this exact enquiry straight to Aldo Einston on WhatsApp.
                </p>
                <div className="mt-4 flex flex-wrap gap-3">
                  <a
                    href={buildWhatsAppLink(
                      `Hi Thunibazaar (${enquiry.topic}) - Name: ${enquiry.name}, Contact: ${enquiry.contact}. Notes: ${enquiry.notes}`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="tb-btn-accent text-xs"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>Send via WhatsApp Now</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setSent(false);
                      setEnquiry({ name: '', contact: '', topic: 'Custom Order', notes: '' });
                    }}
                    className="tb-btn-secondary text-xs"
                  >
                    Send Another Note
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="enq-name" className="mb-1 block text-xs font-semibold">
                    Your Name *
                  </label>
                  <input
                    id="enq-name"
                    type="text"
                    value={enquiry.name}
                    onChange={(e) => setEnquiry({ ...enquiry, name: e.target.value })}
                    placeholder="Your name"
                    className="tb-input"
                  />
                </div>
                <div>
                  <label htmlFor="enq-contact" className="mb-1 block text-xs font-semibold">
                    Phone or Email
                  </label>
                  <input
                    id="enq-contact"
                    type="text"
                    value={enquiry.contact}
                    onChange={(e) => setEnquiry({ ...enquiry, contact: e.target.value })}
                    placeholder="+91 98765 43210"
                    className="tb-input"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="enq-topic" className="mb-1 block text-xs font-semibold">
                    Enquiry Type
                  </label>
                  <select
                    id="enq-topic"
                    value={enquiry.topic}
                    onChange={(e) => setEnquiry({ ...enquiry, topic: e.target.value })}
                    className="tb-input"
                  >
                    <option>Custom Single Piece Order</option>
                    <option>College / Event Bulk Batch</option>
                    <option>Corporate / Team Polos &amp; Jerseys</option>
                    <option>Streetwear Brand Blank Supply</option>
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="enq-notes" className="mb-1 block text-xs font-semibold">
                    Project Details *
                  </label>
                  <textarea
                    id="enq-notes"
                    rows={3}
                    value={enquiry.notes}
                    onChange={(e) => setEnquiry({ ...enquiry, notes: e.target.value })}
                    placeholder="Garment type, estimated quantity, sizes, and print placement..."
                    className="tb-input"
                  />
                </div>
                <div className="sm:col-span-2">
                  <button type="submit" className="tb-btn-primary">
                    <Send className="h-4 w-4" />
                    <span>Submit Enquiry</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
