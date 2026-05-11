import { Phone, Mail } from 'lucide-react';

const quickLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Get a Quote', href: '#quote' },
];

const areas = [
  'Downtown Austin',
  'South Congress',
  'East Austin',
  'Round Rock',
  'Cedar Park',
  'Pflugerville',
];

export default function Footer() {
  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#1E3A2F]">
      <div className="max-w-[1200px] mx-auto px-4 md:px-6 pt-16 pb-0">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 pb-12">
          {/* Left */}
          <div className="flex flex-col gap-3">
            <span className="font-serif text-[24px] text-white">Breza Home Cleaning</span>
            <p className="font-sans text-[15px] text-white/70">Fresh start, every time.</p>
            <div className="flex flex-col gap-2.5 mt-4">
              <a
                href="tel:5125550184"
                className="flex items-center gap-2 font-sans text-[15px] text-white/90 no-underline hover:text-white transition-colors"
              >
                <Phone size={16} className="text-white/60" />
                (512) 555-0184
              </a>
              <a
                href="mailto:hello@brezacleaning.com"
                className="flex items-center gap-2 font-sans text-[15px] text-white/90 no-underline hover:text-white transition-colors"
              >
                <Mail size={16} className="text-white/60" />
                hello@brezacleaning.com
              </a>
            </div>
          </div>

          {/* Center */}
          <div>
            <p className="font-sans text-[12px] uppercase tracking-[0.1em] text-white/50 mb-4">
              Quick Links
            </p>
            <ul className="flex flex-col gap-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => { e.preventDefault(); scrollTo(link.href); }}
                    className="font-sans text-[14px] text-white/80 hover:text-white no-underline transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Right */}
          <div>
            <p className="font-sans text-[12px] uppercase tracking-[0.1em] text-white/50 mb-4">
              Service Area
            </p>
            <p className="font-sans text-[14px] text-white/70 leading-[1.6]">
              Proudly serving Austin, TX and surrounding areas:
            </p>
            <ul className="mt-2 flex flex-col gap-1">
              {areas.map((a) => (
                <li key={a} className="font-sans text-[14px] text-white/85">
                  {a}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div
        className="border-t py-5"
        style={{
          background: 'rgba(0,0,0,0.2)',
          borderColor: 'rgba(255,255,255,0.1)',
        }}
      >
        <div className="max-w-[1200px] mx-auto px-4 md:px-6 flex flex-col md:flex-row items-center justify-between gap-2 text-center md:text-left">
          <p className="font-sans text-[13px] text-white/50">
            © 2025 Breza Home Cleaning. All rights reserved.
          </p>
          <p className="font-sans text-[13px] text-white/50">
            <a href="#" className="hover:text-white/90 no-underline transition-colors">Privacy Policy</a>
            {' · '}
            <a href="#" className="hover:text-white/90 no-underline transition-colors">Terms of Service</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
