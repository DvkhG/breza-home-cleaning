import { RefreshCw, Sparkles, Home, Key } from 'lucide-react';

const services = [
  {
    icon: RefreshCw,
    title: 'Recurring Cleaning',
    description: 'Weekly or bi-weekly visits to keep your home consistently fresh.',
  },
  {
    icon: Sparkles,
    title: 'Deep Cleaning',
    description: 'A thorough top-to-bottom clean for when your home needs a full reset.',
  },
  {
    icon: Home,
    title: 'Move-In / Move-Out',
    description: 'Leave your old place spotless or arrive to a perfectly clean new one.',
  },
  {
    icon: Key,
    title: 'Airbnb Turnover',
    description: 'Fast, reliable turnovers that keep your guests happy and reviews high.',
  },
];

export default function Services() {
  return (
    <section id="services" className="bg-white py-24 md:py-[96px]">
      <div className="max-w-[1200px] mx-auto px-4 md:px-6">
        <h2 className="font-serif text-[40px] text-[#1C2422] text-center mb-12">
          What We Take Care Of
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {services.map(({ icon: Icon, title, description }) => (
            <div
              key={title}
              className="bg-white border border-[#DDE8E2] rounded-[12px] p-7 flex flex-col gap-4 hover:border-[#4A7C59] hover:shadow-[0_4px_20px_rgba(74,124,89,0.12)] transition-all duration-200 ease-in-out"
            >
              <Icon size={28} className="text-[#4A7C59]" strokeWidth={1.5} />
              <div>
                <h3 className="font-sans font-semibold text-[16px] text-[#1C2422] mb-2">{title}</h3>
                <p className="font-sans text-[14px] text-[#6B7B72] leading-[1.6]">{description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
