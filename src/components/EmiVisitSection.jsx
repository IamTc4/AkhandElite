import { useMemo, useState } from 'react';
import { Calculator, CalendarCheck, Landmark } from 'lucide-react';
import { BANK_PARTNERS } from '../data/projectData';
import LeadForm from './LeadForm';

function formatINR(num) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(num);
}

export default function EmiVisitSection({ unlockedLead, onLeadUnlocked, onResetLead }) {
  const [propertyPrice, setPropertyPrice] = useState(3999000);
  const [downPaymentPct, setDownPaymentPct] = useState(20);
  const [rate, setRate] = useState(8.5);
  const [tenureYears, setTenureYears] = useState(20);

  const { loanAmount, emi, totalInterest } = useMemo(() => {
    const principal = Math.round(propertyPrice * (1 - downPaymentPct / 100));
    const monthlyRate = rate / 12 / 100;
    const months = tenureYears * 12;
    if (monthlyRate === 0) {
      const m = Math.round(principal / months);
      return { loanAmount: principal, emi: m, totalInterest: 0 };
    }
    const factor = Math.pow(1 + monthlyRate, months);
    const monthlyEmi = Math.round((principal * monthlyRate * factor) / (factor - 1));
    return {
      loanAmount: principal,
      emi: monthlyEmi,
      totalInterest: monthlyEmi * months - principal,
    };
  }, [propertyPrice, downPaymentPct, rate, tenureYears]);

  return (
    <section id="visit" className="mx-auto max-w-7xl px-6 py-20 sm:px-8 sm:py-28 lg:px-12 lg:py-32">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left: EMI Calculator */}
        <div className="lg:col-span-6 rounded-2xl border border-[#E7E1D6] bg-white p-8 sm:p-10">
          <div className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#8C6A32]">
            <Calculator className="h-4 w-4 text-[#B08D57]" />
            Home Loan Estimator
          </div>
          <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#1C1B19]">
            Monthly EMI Calculator
          </h2>

          <div className="mt-4 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setPropertyPrice(3999000)}
              className={`rounded-lg border px-3.5 py-2 text-xs font-semibold transition cursor-pointer ${propertyPrice === 3999000
                  ? 'border-[#1C1B19] bg-[#1C1B19] text-white'
                  : 'border-[#DCD4C6] text-[#1C1B19] hover:border-[#B08D57]'
                }`}
            >
              1 BHK (₹39.99 Lacs*)
            </button>
            <button
              type="button"
              onClick={() => setPropertyPrice(6299000)}
              className={`rounded-lg border px-3.5 py-2 text-xs font-semibold transition cursor-pointer ${propertyPrice === 6299000
                  ? 'border-[#1C1B19] bg-[#1C1B19] text-white'
                  : 'border-[#DCD4C6] text-[#1C1B19] hover:border-[#B08D57]'
                }`}
            >
              2 BHK (₹62.99 Lacs*)
            </button>
          </div>

          <div className="mt-6 space-y-5">
            <div>
              <div className="flex justify-between text-xs font-medium">
                <span>Property Value</span>
                <span className="font-semibold text-[#1C1B19]">{formatINR(propertyPrice)}</span>
              </div>
              <input
                type="range"
                min={3500000}
                max={9000000}
                step={50000}
                value={propertyPrice}
                onChange={(e) => setPropertyPrice(Number(e.target.value))}
                className="mt-2 w-full accent-[#B08D57]"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <div className="flex justify-between text-xs font-medium">
                  <span>Down Payment</span>
                  <span className="font-semibold">{downPaymentPct}%</span>
                </div>
                <input
                  type="range"
                  min={10}
                  max={50}
                  step={5}
                  value={downPaymentPct}
                  onChange={(e) => setDownPaymentPct(Number(e.target.value))}
                  className="mt-2 w-full accent-[#B08D57]"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs font-medium">
                  <span>Interest Rate</span>
                  <span className="font-semibold">{rate}%</span>
                </div>
                <input
                  type="range"
                  min={7.5}
                  max={11}
                  step={0.1}
                  value={rate}
                  onChange={(e) => setRate(Number(e.target.value))}
                  className="mt-2 w-full accent-[#B08D57]"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs font-medium">
                  <span>Tenure</span>
                  <span className="font-semibold">{tenureYears} yrs</span>
                </div>
                <input
                  type="range"
                  min={5}
                  max={30}
                  step={1}
                  value={tenureYears}
                  onChange={(e) => setTenureYears(Number(e.target.value))}
                  className="mt-2 w-full accent-[#B08D57]"
                />
              </div>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-3 gap-3 rounded-xl border border-[#E7E1D6] bg-[#FAF8F4] p-4">
            <div>
              <span className="block text-xs font-medium text-[#6B655D]">Est. Monthly EMI</span>
              <span className="mt-0.5 block font-sans text-xl sm:text-2xl font-extrabold tracking-tight tabular-nums text-[#8C6A32]">
                {formatINR(emi)}
              </span>
            </div>
            <div>
              <span className="block text-xs font-medium text-[#6B655D]">Loan Amount</span>
              <span className="mt-0.5 block text-sm font-bold tabular-nums text-[#1C1B19]">{formatINR(loanAmount)}</span>
            </div>
            <div>
              <span className="block text-xs font-medium text-[#6B655D]">Total Interest</span>
              <span className="mt-0.5 block text-sm font-bold tabular-nums text-[#1C1B19]">{formatINR(totalInterest)}</span>
            </div>
          </div>
          <p className="mt-2.5 text-xs text-[#6B655D]">
            *Indicative calculation only. Actual EMI depends on bank sanction &amp; eligibility.
          </p>

          <div className="mt-5 border-t border-[#E7E1D6] pt-4">
            <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#8C6A32]">
              <Landmark className="h-3.5 w-3.5 text-[#B08D57]" />
              Home Loan Financing Partners
            </div>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {BANK_PARTNERS.map((bank) => (
                <span
                  key={bank}
                  className="rounded-md border border-[#E7E1D6] bg-[#FAF8F4] px-2.5 py-1 text-xs font-semibold text-[#3B3833]"
                >
                  {bank}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Schedule a Site Visit */}
        <div className="lg:col-span-6 rounded-2xl border border-[#B08D57]/40 bg-[#1C1B19] p-8 sm:p-10 text-white">
          <div className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#E5C896]">
            <CalendarCheck className="h-4 w-4 text-[#B08D57]" />
            Private Tour · Vasai East
          </div>
          <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-white">
            Schedule a Site Visit
          </h2>
          <p className="mt-2 mb-5 text-sm text-white/75">
            Book a guided walkthrough of the sample residence &amp; podium. Sales Gallery address and
            Google Maps pin unlock immediately upon submission.
          </p>

          <LeadForm
            source="site_visit_scheduler"
            showSiteVisitFields
            submitLabel="Confirm Site Visit"
            dark
            unlockedLead={unlockedLead}
            onLeadUnlocked={onLeadUnlocked}
            onResetLead={onResetLead}
          />
        </div>
      </div>
    </section>
  );
}
