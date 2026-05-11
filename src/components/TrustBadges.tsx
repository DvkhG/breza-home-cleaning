import { Shield, UserCheck, Leaf, Star, MapPin } from 'lucide-react';

const items = [
  {
    icon: Shield,
    label: 'Fully Insured',
    support: 'Covered on every job, every time.',
  },
  {
    icon: UserCheck,
    label: 'Background-Checked',
    support: 'Every cleaner is vetted before they enter your home.',
  },
  {
    icon: Leaf,
    label: 'Eco-Friendly Products',
    support: 'Safe for kids, pets, and the planet.',
  },
  {
    icon: Star,
    label: 'Satisfaction Guaranteed',
    support: "Not happy? We'll re-clean for free.",
  },
  {
    icon: MapPin,
    label: 'Austin-Based Since 2019',
    support: 'Local team, local care.',
  },
];

export default function TrustBadges() {
  return (
    <section id="trust" className="bg-[#E8F0EB] py-16 md:py-[96px]">
      <div className="max-w-[1200px] mx-auto px-4 md:px-6">
        <h2 className="font-serif text-[28px] text-[#1C2422] text-center mb-10">
          Why Austin Families Choose Breza
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
          {items.map(({ icon: Icon, label, support }) => (
            <div key={label} className="flex flex-col items-center text-center gap-3">
              <Icon size={32} className="text-[#4A7C59]" strokeWidth={1.5} />
              <p className="font-sans text-[15px] font-bold text-[#1C2422]">{label}</p>
              <p className="font-sans text-[13px] text-[#6B7B72] leading-[1.5]">{support}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
