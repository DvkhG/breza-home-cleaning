const badges = [
  { platform: 'Google Reviews', rating: '4.9', stars: true },
  { platform: 'Yelp', rating: '4.8', stars: true },
  { platform: 'Nextdoor', label: 'Neighborhood Favorite', stars: false },
  { platform: 'Facebook', rating: '5.0', stars: true },
];

function Stars() {
  return (
    <span className="text-[#F59E0B] text-[13px] tracking-tight">★★★★★</span>
  );
}

export default function PlatformTrust() {
  return (
    <section className="bg-white border-t border-b border-[#DDE8E2] py-6">
      <div className="max-w-[1200px] mx-auto px-4 md:px-6 flex flex-col items-center gap-4">
        <p className="font-sans text-[13px] text-[#6B7B72]">Trusted and reviewed on</p>
        <div className="grid grid-cols-2 md:flex md:flex-row gap-3 md:gap-4 justify-center">
          {badges.map((b) => (
            <div
              key={b.platform}
              className="border border-[#DDE8E2] rounded-full px-5 py-2 flex items-center gap-2"
            >
              <span className="font-sans text-[14px] text-[#6B7B72]">{b.platform}</span>
              {b.stars && <Stars />}
              {b.rating && (
                <span className="font-sans text-[14px] text-[#6B7B72]">{b.rating}</span>
              )}
              {b.label && (
                <span className="font-sans text-[14px] text-[#6B7B72]">{b.label}</span>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
