import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const navLinks = [
  { label: 'Services', href: '#services' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'FAQ', href: '#faq' },
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (href: string) => {
    setOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-[#DDE8E2] transition-shadow duration-200"
      style={{ boxShadow: scrolled ? '0 2px 12px rgba(0,0,0,0.08)' : 'none' }}
    >
      <div className="max-w-[1200px] mx-auto px-4 md:px-6 h-16 flex items-center justify-between">
        {/* Wordmark */}
        <a
          href="#home"
          onClick={(e) => { e.preventDefault(); scrollTo('#home'); }}
          className="flex items-center gap-2 no-underline"
        >
          <span className="font-serif text-[22px] text-[#1E3A2F] leading-none">Breza</span>
          <span className="w-1 h-1 rounded-full bg-[#6B7B72] inline-block" />
          <span className="font-sans text-[14px] text-[#6B7B72]">Home Cleaning</span>
        </a>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => { e.preventDefault(); scrollTo(link.href); }}
              className="font-sans text-[14px] text-[#6B7B72] hover:text-[#4A7C59] transition-colors duration-150 no-underline"
            >
              {link.label}
            </a>
          ))}
          <button
            onClick={() => scrollTo('#quote')}
            className="bg-[#4A7C59] text-white font-sans font-medium text-[14px] px-5 py-2.5 rounded-[8px] hover:bg-[#2D5040] transition-colors duration-150 ml-2"
          >
            Get a Free Quote
          </button>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden text-[#1C2422] p-2 -mr-2"
          onClick={() => setOpen(!open)}
          aria-label={open ? 'Close menu' : 'Open menu'}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile dropdown */}
      {open && (
        <div className="md:hidden bg-white border-b border-[#DDE8E2] p-4 flex flex-col">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => { e.preventDefault(); scrollTo(link.href); }}
              className="font-sans text-[16px] text-[#1C2422] hover:text-[#4A7C59] py-3 border-b border-[#DDE8E2] no-underline flex items-center"
            >
              {link.label}
            </a>
          ))}
          <button
            onClick={() => scrollTo('#quote')}
            className="mt-4 bg-[#4A7C59] text-white font-sans font-medium text-[16px] py-4 rounded-[8px] hover:bg-[#2D5040] transition-colors duration-150 w-full"
          >
            Get a Free Quote
          </button>
        </div>
      )}
    </nav>
  );
}
