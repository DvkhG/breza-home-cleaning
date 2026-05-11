import { Sparkles } from 'lucide-react';

export default function Hero() {
  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="pt-16 bg-[#FAFAF8] relative overflow-hidden"
      style={{ backgroundImage: 'linear-gradient(135deg, rgba(74,124,89,0.04) 0%, transparent 60%)' }}
    >
      <div className="max-w-[1200px] mx-auto px-4 md:px-6 py-20 md:py-[120px] flex flex-col md:flex-row items-center gap-10 md:gap-12">
        {/* Left */}
        <div className="flex-1 md:basis-[55%] flex flex-col gap-5">
          {/* Label */}
          <div className="flex items-center gap-2">
            <Sparkles size={14} className="text-[#4A7C59]" />
            <span className="font-sans text-[12px] uppercase tracking-[0.1em] text-[#4A7C59]">
              Serving Austin, TX Since 2019
            </span>
          </div>

          {/* Headline */}
          <h1 className="font-serif text-[36px] md:text-[56px] leading-[1.1] text-[#1C2422]">
            A Cleaner Home.<br />
            A Calmer Life.
          </h1>

          {/* Subheadline */}
          <p className="font-sans text-[18px] text-[#6B7B72] leading-[1.6] max-w-[480px]">
            Austin's most trusted residential cleaning service —
            recurring, deep clean, move-out, and Airbnb turnover.
          </p>

          {/* CTA */}
          <div className="flex flex-col items-start gap-3 mt-2">
            <button
              onClick={() => scrollTo('#quote')}
              className="bg-[#4A7C59] text-white font-sans font-medium text-[15px] px-7 py-[14px] rounded-[8px] hover:bg-[#2D5040] transition-colors duration-150 min-h-[44px]"
            >
              Get My Free Quote
            </button>
            <p className="font-sans text-[13px] text-[#6B7B72]">
              ⭐ 4.9 stars · 200+ happy Austin homeowners
            </p>
          </div>
        </div>

        {/* Right — photo */}
        <div className="w-full md:flex-1 md:basis-[45%]">
          <img
            src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=900&q=80"
            alt="Bright, clean modern living room interior"
            className="w-full object-cover rounded-[16px]"
            style={{ height: 'clamp(280px, 40vw, 500px)' }}
          />
        </div>
      </div>
    </section>
  );
}
