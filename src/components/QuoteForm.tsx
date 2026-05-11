import { useState } from 'react';
import { CheckCircle } from 'lucide-react';

interface FormData {
  name: string;
  phone: string;
  email: string;
  service: string;
  homeSize: string;
  date: string;
  notes: string;
}

const inputClass =
  'w-full font-sans text-[15px] border border-[#DDE8E2] rounded-[8px] px-4 py-3 focus:outline-none focus:border-[#4A7C59] transition-colors duration-150 text-[#1C2422] bg-white placeholder:text-[#6B7B72]';

export default function QuoteForm() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState<FormData>({
    name: '',
    phone: '',
    email: '',
    service: '',
    homeSize: '',
    date: '',
    notes: '',
  });

  const set = (field: keyof FormData) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => setForm((f) => ({ ...f, [field]: e.target.value }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="quote" className="bg-white py-24 md:py-[96px]">
      <div className="max-w-[1200px] mx-auto px-4 md:px-6">
        <div className="text-center mb-10">
          <h2 className="font-serif text-[40px] text-[#1C2422]">
            Get Your Free Quote in 60 Seconds
          </h2>
          <p className="font-sans text-[16px] text-[#6B7B72] mt-3">
            No commitment. We'll reach out within 60 minutes.
          </p>
        </div>

        <div className="max-w-[560px] mx-auto">
          {submitted ? (
            <div className="flex flex-col items-center text-center gap-5 py-12 animate-fade-in">
              <CheckCircle size={48} className="text-[#4A7C59]" />
              <h3 className="font-serif text-[28px] text-[#4A7C59]">
                Thanks! We'll be in touch within 60 minutes.
              </h3>
              <p className="font-sans text-[16px] text-[#6B7B72] leading-[1.6]">
                Check your email and phone —<br />we'll confirm your quote shortly.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <input
                type="text"
                className={inputClass}
                placeholder="Your full name"
                value={form.name}
                onChange={set('name')}
                required
              />
              <input
                type="tel"
                className={inputClass}
                placeholder="(512) 000-0000"
                value={form.phone}
                onChange={set('phone')}
                required
              />
              <input
                type="email"
                className={inputClass}
                placeholder="you@email.com"
                value={form.email}
                onChange={set('email')}
                required
              />
              <select
                className={inputClass}
                value={form.service}
                onChange={set('service')}
                required
              >
                <option value="" disabled>Please select a service</option>
                <option value="recurring">Recurring Cleaning</option>
                <option value="deep">Deep Cleaning</option>
                <option value="moveinout">Move-In / Move-Out</option>
                <option value="airbnb">Airbnb Turnover</option>
              </select>
              <select
                className={inputClass}
                value={form.homeSize}
                onChange={set('homeSize')}
                required
              >
                <option value="" disabled>Please select home size</option>
                <option value="studio">Studio / 1 Bedroom</option>
                <option value="2br">2 Bedrooms</option>
                <option value="3br">3 Bedrooms</option>
                <option value="4br+">4+ Bedrooms</option>
              </select>
              <div className="flex flex-col gap-[6px]">
                <label className="font-sans text-[14px] font-medium text-[#1C2422]">
                  Preferred Date
                </label>
                <input
                  type="date"
                  className={inputClass}
                  value={form.date}
                  onChange={set('date')}
                  required
                />
              </div>
              <textarea
                className={`${inputClass} resize-none`}
                rows={3}
                placeholder="Anything we should know? (optional)"
                value={form.notes}
                onChange={set('notes')}
              />
              <button
                type="submit"
                className="w-full bg-[#4A7C59] text-white font-sans font-semibold text-[16px] py-4 rounded-[8px] hover:bg-[#2D5040] transition-colors duration-150 mt-1 min-h-[44px]"
              >
                Request My Free Quote →
              </button>
              <p className="font-sans text-[13px] text-[#6B7B72] text-center mt-1">
                🔒 Your info is private. No spam, ever.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
