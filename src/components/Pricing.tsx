import { useState } from 'react';
import { Check, Wallet, SlidersHorizontal, RefreshCw, Plus, Minus } from 'lucide-react';

const plans = [
  {
    badge: 'Best Value',
    badgeStyle: 'text-[#4A7C59] bg-[#E8F0EB]',
    title: 'Recurring Clean',
    price: 'From $120',
    priceNote: '/visit · billed after each clean',
    idealFor: 'Busy households that want consistent upkeep',
    features: [
      'Kitchen surfaces & appliances wiped down',
      'Bathrooms sanitized (toilet, sink, tub/shower)',
      'All floors vacuumed and mopped',
      'Beds made and linens straightened',
      'Trash emptied throughout',
      'Mirrors and glass surfaces cleaned',
      'Same trusted cleaner every visit',
      '10% discount vs one-time rate',
    ],
    highlight: false,
  },
  {
    badge: 'Most Popular',
    badgeStyle: 'text-white bg-[#4A7C59]',
    title: 'Deep Clean',
    price: 'From $220',
    priceNote: '/visit · one-time or first visit',
    idealFor: 'Homes that need a thorough reset',
    features: [
      'Everything in Recurring Clean, plus:',
      'Inside oven and microwave cleaned',
      'Inside refrigerator wiped down',
      'Baseboards, door frames & light switches',
      'Window sills and blinds dusted',
      'Cabinet fronts wiped',
      'Grout and tile scrubbed',
      'Under and behind furniture vacuumed',
      'Ideal as a starting clean before recurring service',
    ],
    highlight: true,
  },
  {
    badge: null,
    badgeStyle: '',
    title: 'Move-In / Move-Out',
    price: 'From $280',
    priceNote: '/visit · flat rate by home size',
    idealFor: 'Renters, buyers, sellers, and landlords',
    features: [
      'Everything in Deep Clean, plus:',
      'Inside all cabinets and drawers',
      'Inside all closets wiped down',
      'Walls spot-cleaned',
      'All appliances cleaned inside and out',
      'Garage sweep (on request)',
      'Receipt provided for landlord or realtor',
      'Deposit-back guarantee or we re-clean free',
    ],
    highlight: false,
  },
  {
    badge: null,
    badgeStyle: '',
    title: 'Airbnb Turnover',
    price: 'From $95',
    priceNote: '/turnover · based on unit size',
    idealFor: 'Short-term rental hosts and property managers',
    features: [
      'Full clean between every guest checkout',
      'Fresh linens swapped and beds made',
      'Toiletries restocked (host supplies)',
      'Dishes washed and put away',
      'Trash removed and bins relined',
      'Listing photos maintained (tidy staging)',
      'Damage noted and reported to host',
      'Checkout-ready within 3 hours',
    ],
    highlight: false,
  },
];

const infoItems = [
  {
    icon: Wallet,
    label: 'No Deposits Required',
    support: 'We bill after every clean. No upfront payment.',
  },
  {
    icon: SlidersHorizontal,
    label: 'Custom Quotes Available',
    support: "Larger homes or special requests? We'll price it right for you.",
  },
  {
    icon: RefreshCw,
    label: 'Pause or Cancel Anytime',
    support: 'Recurring plans have zero lock-in. Cancel with 24hr notice.',
  },
];

const pricingFaqs = [
  {
    q: 'What affects the final price?',
    a: "Home size, number of bathrooms, and the type of clean are the main factors. Homes with pets or that haven't been professionally cleaned recently may require additional time, which we'll always discuss before your first visit.",
  },
  {
    q: 'Do I need to be home during the clean?',
    a: 'Not at all. Most of our clients provide a key or door code. Your home is fully insured and every cleaner is background-checked.',
  },
  {
    q: 'How does the recurring discount work?',
    a: 'Clients on a weekly or bi-weekly plan automatically receive 10% off every visit compared to our one-time rate. The discount applies from your very first recurring clean.',
  },
  {
    q: 'Can I start with a deep clean and then switch to recurring?',
    a: 'Yes — and we recommend it. A deep clean gets your home to a great baseline, then recurring visits keep it there for less.',
  },
];

function PricingFaq() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <div className="max-w-[720px] mx-auto mt-12">
      <h3 className="font-serif text-[28px] text-[#1C2422] text-center mb-8">
        Pricing Questions
      </h3>
      <div className="divide-y divide-[#DDE8E2]">
        {pricingFaqs.map((item, i) => (
          <div key={i}>
            <button
              className="w-full flex items-center justify-between py-4 text-left min-h-[44px]"
              onClick={() => setOpen(open === i ? null : i)}
            >
              <span className="font-sans text-[15px] font-medium text-[#1C2422] pr-4">
                {item.q}
              </span>
              {open === i ? (
                <Minus size={18} className="text-[#4A7C59] shrink-0" />
              ) : (
                <Plus size={18} className="text-[#6B7B72] shrink-0" />
              )}
            </button>
            <div
              className="overflow-hidden transition-all duration-200 ease-in-out"
              style={{ maxHeight: open === i ? '300px' : '0px' }}
            >
              <p className="font-sans text-[14px] text-[#6B7B72] leading-[1.7] pb-4">{item.a}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Pricing() {
  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="pricing" className="bg-[#FAFAF8] py-24 md:py-[96px]">
      <div className="max-w-[1200px] mx-auto px-4 md:px-6">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="font-serif text-[40px] text-[#1C2422]">Simple, Honest Pricing</h2>
          <p className="font-sans text-[16px] text-[#6B7B72] mt-3">
            No hidden fees. No surprises. Just a clean home.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-5">
          {plans.map((plan) => (
            <div
              key={plan.title}
              className={`bg-white rounded-[16px] p-7 flex flex-col gap-4 transition-transform duration-200 ${
                plan.highlight
                  ? 'border-2 border-[#4A7C59] shadow-[0_8px_32px_rgba(74,124,89,0.15)] md:scale-[1.02]'
                  : 'border border-[#DDE8E2]'
              }`}
            >
              {/* Badge */}
              {plan.badge ? (
                <span
                  className={`self-start font-sans text-[12px] font-medium px-3 py-1 rounded-full ${plan.badgeStyle}`}
                >
                  {plan.badge}
                </span>
              ) : (
                <div className="h-[26px]" />
              )}

              <h3 className="font-serif text-[22px] text-[#1C2422]">{plan.title}</h3>

              <div>
                <span className="font-serif text-[36px] text-[#4A7C59] leading-none">
                  {plan.price}
                </span>
                <p className="font-sans text-[13px] text-[#6B7B72] mt-1">{plan.priceNote}</p>
              </div>

              <p className="font-sans text-[14px] italic text-[#6B7B72]">
                Ideal for: {plan.idealFor}
              </p>

              <hr className="border-[#DDE8E2]" />

              <ul className="flex flex-col gap-2 flex-grow">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2">
                    <Check size={15} className="text-[#4A7C59] shrink-0 mt-0.5" />
                    <span className="font-sans text-[14px] text-[#1C2422] leading-[1.5]">{f}</span>
                  </li>
                ))}
              </ul>

              <button
                onClick={() => scrollTo('#quote')}
                className="mt-auto w-full bg-[#4A7C59] text-white font-sans font-medium text-[14px] py-[14px] rounded-[8px] hover:bg-[#2D5040] transition-colors duration-150 min-h-[44px]"
              >
                Get a Quote
              </button>
            </div>
          ))}
        </div>

        {/* Info strip */}
        <div className="bg-[#E8F0EB] rounded-[12px] mt-10 px-6 py-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          {infoItems.map(({ icon: Icon, label, support }) => (
            <div key={label} className="flex items-start gap-3">
              <Icon size={22} className="text-[#4A7C59] shrink-0 mt-0.5" />
              <div>
                <p className="font-sans text-[15px] font-bold text-[#1C2422]">{label}</p>
                <p className="font-sans text-[13px] text-[#6B7B72] mt-0.5 leading-[1.5]">{support}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Pricing FAQ */}
        <PricingFaq />
      </div>
    </section>
  );
}
