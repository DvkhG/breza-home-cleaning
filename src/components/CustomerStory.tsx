import { CheckCircle } from 'lucide-react';

const results = [
  '14 months as a recurring client',
  'Switched from one-time to bi-weekly after first clean',
  'Estimated 3 hours saved per week',
  '"Would recommend to every busy parent"',
];

export default function CustomerStory() {
  return (
    <section className="bg-white py-24 md:py-[96px]">
      <div className="max-w-[1200px] mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row gap-12 md:gap-16 items-start">
          {/* Left */}
          <div className="flex-1 flex flex-col gap-5">
            <span className="font-sans text-[12px] uppercase tracking-[0.1em] text-[#4A7C59]">
              Customer Spotlight
            </span>
            <h2 className="font-serif text-[36px] text-[#1C2422] leading-[1.15]">
              From chaos to calm —<br />every single week.
            </h2>
            <div className="font-sans text-[16px] text-[#6B7B72] leading-[1.75] flex flex-col gap-4">
              <p>
                When Jennifer moved to Austin with her husband and three kids, keeping up with house
                cleaning felt impossible. Between school runs, work, and after-school activities,
                weekends were the only option — and they didn't want to spend them cleaning.
              </p>
              <p>
                She booked Breza for a one-time deep clean first. Within two weeks, she'd switched to
                a recurring bi-weekly plan.
              </p>
              <p>
                "I didn't realize how much mental energy I was spending thinking about cleaning," she
                told us. "Now I don't think about it at all. I just come home on Tuesday and
                everything is perfect."
              </p>
              <p>Jennifer has been a Breza client for 14 months.</p>
            </div>

            {/* Pull quote */}
            <blockquote className="border-l-[3px] border-[#4A7C59] pl-5 mt-2">
              <p className="font-serif italic text-[22px] text-[#4A7C59] leading-[1.4]">
                "I just come home on Tuesday and everything is perfect."
              </p>
              <footer className="font-sans text-[14px] text-[#6B7B72] mt-2">
                — Jennifer T., Cedar Park, Austin
              </footer>
            </blockquote>
          </div>

          {/* Right — results card */}
          <div className="w-full md:w-[380px] shrink-0">
            <div className="bg-[#E8F0EB] rounded-[16px] p-8">
              <h3 className="font-serif text-[22px] text-[#1C2422]">Jennifer's Results</h3>
              <hr className="border-[rgba(74,124,89,0.3)] my-4" />
              <ul className="flex flex-col">
                {results.map((r) => (
                  <li key={r} className="flex items-start gap-2.5 my-3">
                    <CheckCircle size={18} className="text-[#4A7C59] shrink-0 mt-0.5" />
                    <span className="font-sans text-[15px] text-[#1C2422] leading-[1.5]">{r}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
