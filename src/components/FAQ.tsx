import { useState } from 'react';
import { Plus, Minus, Shield, MessageCircle, CalendarCheck } from 'lucide-react';

interface FAQItem {
  q: string;
  a: string;
}

interface FAQGroup {
  category: string;
  items: FAQItem[];
}

const groups: FAQGroup[] = [
  {
    category: 'TRUST & SAFETY',
    items: [
      {
        q: "Who will be coming into my home?",
        a: "Every Breza cleaner goes through a thorough background check and in-person interview before their first job. You'll receive a name and photo of your cleaner before each visit so you always know who to expect. We never send strangers — we send professionals you can trust.",
      },
      {
        q: "Do I need to be home during the clean?",
        a: "Most of our clients aren't home — and that's completely fine. Many leave a spare key or door code, which we store securely and never share. If you prefer to be home for the first visit while you get comfortable with us, that works too.",
      },
      {
        q: "Are you insured if something gets damaged?",
        a: "Yes. Breza Home Cleaning is fully insured and bonded. In the rare event that something is damaged during a clean, we handle it promptly and professionally. You're covered. No awkward conversations needed.",
      },
    ],
  },
  {
    category: 'PRICING & PAYMENT',
    items: [
      {
        q: "Why do prices vary? Will I get a surprise bill?",
        a: "Never. We give you a firm quote before any clean begins — based on your home size, the type of service, and any specific requests you have. The price you're quoted is the price you pay. No surprise add-ons, no hidden fees.",
      },
      {
        q: "When do I pay and how?",
        a: "We bill after every clean, not before. You'll receive a text or email with a simple payment link once the job is done. We accept all major credit and debit cards. No cash required, no invoices to chase.",
      },
      {
        q: "Do you require a contract or minimum commitment?",
        a: "No contract, no minimum. Recurring clients can pause or cancel with 24 hours notice — no fees, no awkward calls. We keep clients because they love the service, not because they're locked in.",
      },
    ],
  },
  {
    category: 'THE SERVICE',
    items: [
      {
        q: "What if I'm not happy with the clean?",
        a: 'We have a simple re-clean guarantee. If anything isn\'t up to standard, let us know within 24 hours and we\'ll come back and fix it at no extra charge. Our goal is for every client to come home and feel genuinely delighted — not just "fine with it."',
      },
      {
        q: "Do I need to provide cleaning supplies or equipment?",
        a: "Nope. We bring everything — professional-grade products, vacuums, mops, and all supplies. If you have a preference for specific products (especially for allergies or sensitivities), just let us know and we'll accommodate where we can. We also offer an eco-friendly product option at no extra charge.",
      },
      {
        q: "What areas of my home do you clean?",
        a: "Every clean includes all living areas, bedrooms, bathrooms, and kitchen. Specific inclusions vary by service type — our recurring clean covers all the essentials, while deep cleans go further into areas like inside the oven, behind furniture, and inside the fridge. You can see the full breakdown in our pricing section above.",
      },
    ],
  },
  {
    category: 'GETTING STARTED',
    items: [
      {
        q: "How quickly can I get booked?",
        a: "Faster than you'd expect. Submit your quote request and we'll respond within 60 minutes during business hours. Most new clients are booked within 24–48 hours of their first inquiry. For urgent move-out cleans, call us directly at (512) 555-0184 and we'll do our best to accommodate same-week availability.",
      },
      {
        q: "What's the difference between a deep clean and a recurring clean? Should I start with a deep clean?",
        a: "A deep clean is a thorough, top-to-bottom reset — great if your home hasn't been professionally cleaned recently or you just want a perfect baseline. A recurring clean maintains that standard on an ongoing basis. We strongly recommend starting with a deep clean so our team can bring your home up to the Breza standard before the regular visits begin.",
      },
      {
        q: "What if I have pets?",
        a: "We love pets — and we're experienced working around them. If your pet is anxious around visitors, we recommend keeping them in a separate room during the clean. All our products are pet-safe by default, and we take extra care around food bowls, pet beds, and any areas your pet uses regularly.",
      },
    ],
  },
];

const reassurance = [
  {
    icon: Shield,
    label: 'No risk. Ever.',
    support: 'Re-clean guarantee on every job.',
  },
  {
    icon: MessageCircle,
    label: 'Real humans, fast replies.',
    support: 'Text or call us at (512) 555-0184.',
  },
  {
    icon: CalendarCheck,
    label: 'Book in under 2 minutes.',
    support: 'Get your free quote right below.',
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number>(0);
  let globalIndex = 0;

  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="faq" className="bg-white py-24 md:py-[96px]">
      <div className="max-w-[1200px] mx-auto px-4 md:px-6">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="font-serif text-[40px] text-[#1C2422]">
            Everything You're Wondering About
          </h2>
          <p className="font-sans text-[16px] text-[#6B7B72] mt-3 max-w-[560px] mx-auto">
            We've answered every question we hear from new clients. If yours isn't here, just text
            us at{' '}
            <a href="tel:5125550184" className="text-[#4A7C59] no-underline hover:underline">
              (512) 555-0184
            </a>
            .
          </p>
        </div>

        {/* Accordion */}
        <div className="max-w-[720px] mx-auto">
          {groups.map((group) => (
            <div key={group.category}>
              <p className="font-sans text-[11px] uppercase tracking-[0.1em] text-[#4A7C59] mt-8 mb-2 select-none">
                {group.category}
              </p>
              <div className="divide-y divide-[#DDE8E2]">
                {group.items.map((item) => {
                  const idx = globalIndex++;
                  const isOpen = openIndex === idx;
                  return (
                    <div key={item.q}>
                      <button
                        className="w-full flex items-center justify-between py-4 text-left min-h-[44px]"
                        onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                      >
                        <span className="font-sans text-[15px] font-medium text-[#1C2422] pr-4">
                          {item.q}
                        </span>
                        {isOpen ? (
                          <Minus size={18} className="text-[#4A7C59] shrink-0" />
                        ) : (
                          <Plus size={18} className="text-[#6B7B72] shrink-0" />
                        )}
                      </button>
                      <div
                        className="overflow-hidden transition-all duration-200 ease-in-out"
                        style={{ maxHeight: isOpen ? '400px' : '0px' }}
                      >
                        <p className="font-sans text-[14px] text-[#6B7B72] leading-[1.7] pb-4">
                          {item.a}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Reassurance strip */}
        <div className="bg-[#E8F0EB] rounded-[12px] mt-16 px-6 py-10 grid grid-cols-1 md:grid-cols-3 gap-6 text-center md:text-left">
          {reassurance.map(({ icon: Icon, label, support }) => (
            <div key={label} className="flex flex-col md:flex-row items-center md:items-start gap-3">
              <Icon size={28} className="text-[#4A7C59] shrink-0" strokeWidth={1.5} />
              <div>
                <p className="font-sans text-[16px] font-bold text-[#1C2422]">{label}</p>
                <p className="font-sans text-[14px] text-[#6B7B72] mt-0.5">{support}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Final CTA bridge */}
        <div className="py-20 text-center">
          <h3 className="font-serif text-[36px] text-[#1C2422]">
            Still have questions? We'll answer them personally.
          </h3>
          <p className="font-sans text-[16px] text-[#6B7B72] mt-3 leading-[1.6]">
            Or if you're ready — get your free quote now.<br />
            No commitment, no pressure.
          </p>
          <div className="flex flex-col items-center gap-3 mt-8">
            <button
              onClick={() => scrollTo('#quote')}
              className="bg-[#4A7C59] text-white font-sans font-medium text-[15px] px-8 py-[14px] rounded-[8px] hover:bg-[#2D5040] transition-colors duration-150 min-w-[280px] min-h-[44px]"
            >
              Get My Free Quote →
            </button>
            <p className="font-sans text-[13px] text-[#6B7B72]">
              ⭐ Rated 4.9 stars by 200+ Austin homeowners
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
