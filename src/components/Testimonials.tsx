const reviews = [
  {
    text: "We've had Breza coming every two weeks for over a year now. With two kids and a dog, our house gets messy fast — but after every visit it feels like a brand new home. Maria always remembers the little things, like how we like the throw pillows arranged. That kind of attention to detail is rare.",
    name: 'Sarah M.',
    location: 'Bouldin Creek, Austin',
    service: 'Bi-weekly Recurring Clean',
  },
  {
    text: "I was stressed about getting my deposit back after 4 years in my apartment. A friend recommended Breza and they were worth every dollar. My landlord actually texted me to say it was the cleanest move-out he'd seen in years. Got my full $1,800 deposit back the next day.",
    name: 'James R.',
    location: 'South Congress, Austin',
    service: 'Move-Out Clean',
  },
  {
    text: "I manage 4 Airbnb units across East Austin and Breza handles all my turnovers. They've never missed a checkout window, my average guest rating went from 4.6 to 4.9 after I switched to them, and they text me photos when the unit is ready. Genuinely can't run my rentals without them.",
    name: 'Priya K.',
    location: 'East Austin',
    service: 'Airbnb Turnover',
  },
];

function Stars() {
  return (
    <div className="flex gap-0.5">
      {[...Array(5)].map((_, i) => (
        <span key={i} className="text-[#F59E0B] text-[16px]">★</span>
      ))}
    </div>
  );
}

export default function Testimonials() {
  return (
    <section id="reviews" className="bg-[#FAFAF8] py-24 md:py-[96px]">
      <div className="max-w-[1200px] mx-auto px-4 md:px-6">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="font-serif text-[40px] text-[#1C2422]">
            What Austin Homeowners Are Saying
          </h2>
          <p className="font-sans text-[16px] text-[#6B7B72] mt-3">
            Real customers. Real homes. Real results.
          </p>
          <p className="font-sans text-[14px] text-[#6B7B72] mt-2">
            ⭐ 4.9 out of 5 — 200+ verified Google Reviews
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.map((review) => (
            <div
              key={review.name}
              className="bg-white border border-[#DDE8E2] rounded-[16px] p-7 flex flex-col gap-4 transition-shadow duration-200 hover:shadow-[0_2px_12px_rgba(0,0,0,0.06)]"
            >
              <Stars />
              <p className="font-sans text-[15px] italic text-[#1C2422] leading-[1.7]">
                "{review.text}"
              </p>
              <hr className="border-[#DDE8E2]" />
              <div>
                <p className="font-sans text-[14px] font-bold text-[#1C2422]">{review.name}</p>
                <p className="font-sans text-[13px] text-[#6B7B72]">{review.location}</p>
                <p className="font-sans text-[12px] text-[#4A7C59] uppercase tracking-[0.05em] mt-1">
                  {review.service}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
