import { useState, useEffect, useRef } from 'react';

const stats = [
  { number: '1,400+', label: 'Homes Cleaned in Austin' },
  { number: '4.9 ★', label: 'Average Google Rating' },
  { number: '96%', label: 'Clients Who Book Again' },
  { number: '60 min', label: 'Average Quote Response Time' },
];

function StatItem({ number, label, isLast }: { number: string; label: string; isLast: boolean }) {
  const [displayValue, setDisplayValue] = useState('0');
  const [hasAnimated, setHasAnimated] = useState(false);
  const elementRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          animateCount();
        }
      },
      { threshold: 0.2 }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => observer.disconnect();
  }, [hasAnimated]);

  const animateCount = () => {
    const numericPart = number.replace(/[^0-9.]/g, '');
    const targetValue = parseFloat(numericPart);
    const duration = 2000;
    const startTime = performance.now();

    const update = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      // Ease out cubic: 1 - (1 - x)^3
      const easedProgress = 1 - Math.pow(1 - progress, 3);
      const currentValue = targetValue * easedProgress;

      let formattedValue = '';
      if (number.includes(',')) {
        formattedValue = Math.floor(currentValue).toLocaleString();
      } else if (number.includes('.')) {
        formattedValue = currentValue.toFixed(1);
      } else {
        formattedValue = Math.floor(currentValue).toString();
      }

      // Restore suffixes
      if (number.includes('+')) formattedValue += '+';
      if (number.includes('★')) formattedValue += ' ★';
      if (number.includes('%')) formattedValue += '%';
      if (number.includes('min')) formattedValue += ' min';

      setDisplayValue(formattedValue);

      if (progress < 1) {
        requestAnimationFrame(update);
      } else {
        setDisplayValue(number);
      }
    };

    requestAnimationFrame(update);
  };

  return (
    <div
      ref={elementRef}
      className={`flex flex-col items-center justify-center py-6 md:py-0 text-center ${
        !isLast ? 'border-b md:border-b-0 md:border-r border-white/30 col-span-1' : ''
      }`}
    >
      <span className="font-serif text-[36px] md:text-[52px] text-white leading-none">
        {displayValue}
      </span>
      <span className="font-sans text-[14px] text-white/80 mt-2 leading-[1.4] max-w-[120px]">
        {label}
      </span>
    </div>
  );
}

export default function Stats() {
  return (
    <section id="stats" className="bg-[#4A7C59] w-full">
      <div className="max-w-[1200px] mx-auto px-4 md:px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 py-10 md:py-12">
          {stats.map((stat, i) => (
            <StatItem
              key={stat.label}
              number={stat.number}
              label={stat.label}
              isLast={i === stats.length - 1}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
