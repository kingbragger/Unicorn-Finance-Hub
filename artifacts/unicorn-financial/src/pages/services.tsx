import { Link } from "wouter";
import { ArrowRight, CheckCircle, ShieldCheck, Eye, Clock } from "lucide-react";

const requirements = [
  "South African ID",
  "Proof of income or source of funds",
  "Recent bank statement",
  "Active bank account",
];

const complianceItems = [
  "Loan amount",
  "Interest charged",
  "Service fees",
  "Initiation fee",
  "Total repayment",
  "Monthly instalment",
  "Loan term",
];

export default function Services() {
  return (
    <div className="min-h-screen pt-16">
      {/* Hero */}
      <section className="bg-gradient-to-br from-[#0a1628] via-[#0d1f3c] to-[#122952] py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-[#d4a843] font-semibold text-sm uppercase tracking-wider mb-4">What we offer</p>
          <h1 className="text-5xl font-bold text-white mb-5">Short Term Financial Support</h1>
          <p className="text-white/70 text-xl max-w-2xl mx-auto leading-relaxed">
            Simple, clear, and affordable access to R500 to R2000 when you need it most.
          </p>
        </div>
      </section>

      {/* Main Service */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            <div>
              <p className="text-[#2a7a3a] font-semibold text-sm uppercase tracking-wider mb-3">Short term loans</p>
              <h2 className="text-4xl font-bold text-[#0a1628] mb-5">Access R500 to R2000</h2>
              <p className="text-[#0a1628]/70 leading-relaxed mb-6">
                Our short term loan product is built for people who need a small amount of financial support to move forward. Whether it is covering travel costs, buying supplies, or bridging a short gap, we assess what works for you and provide a clear, agreed repayment plan before you commit.
              </p>

              <div className="space-y-3 mb-8">
                {[
                  "Apply online in minutes",
                  "See your full repayment before accepting",
                  "No hidden costs or surprise fees",
                  "Repayment terms from 7 days to 3 months",
                  "Funds paid directly to you if approved",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-[#2a7a3a] shrink-0" />
                    <span className="text-[#0a1628]/80 text-sm">{item}</span>
                  </div>
                ))}
              </div>

              <Link
                href="/apply"
                className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-[#d4a843] to-[#f0c255] text-[#0a1628] font-bold rounded-xl hover:shadow-lg transition-all"
              >
                Apply Now
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="space-y-5">
              <div className="bg-[#f8f9fc] rounded-2xl p-7 border border-[#0a1628]/8">
                <h4 className="font-bold text-[#0a1628] mb-4">What you need to apply</h4>
                <ul className="space-y-3">
                  {requirements.map((r) => (
                    <li key={r} className="flex items-start gap-3 text-sm text-[#0a1628]/70">
                      <CheckCircle className="w-4 h-4 text-[#d4a843] shrink-0 mt-0.5" />
                      {r}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-gradient-to-br from-[#0a1628] to-[#122952] rounded-2xl p-7 text-white">
                <h4 className="font-bold text-[#d4a843] mb-4">Pricing</h4>
                <div className="space-y-3">
                  {[
                    { label: "Interest rate", value: "1% per month" },
                    { label: "Monthly service fee", value: "R69 incl. VAT" },
                    { label: "Once off initiation fee", value: "R150" },
                  ].map((row) => (
                    <div key={row.label} className="flex justify-between text-sm border-b border-white/10 pb-3">
                      <span className="text-white/70">{row.label}</span>
                      <span className="font-semibold">{row.value}</span>
                    </div>
                  ))}
                  <p className="text-white/50 text-xs pt-1">All costs are shown in full before you accept.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Who It Is For */}
      <section className="py-24 bg-[#f8f9fc]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-[#2a7a3a] font-semibold text-sm uppercase tracking-wider mb-3">Who it is for</p>
            <h2 className="text-4xl font-bold text-[#0a1628] mb-4">Designed for people with a source of income.</h2>
            <p className="text-[#0a1628]/60 max-w-xl mx-auto leading-relaxed">We assess affordability, not just credit scores. If you have income, we can assess what is manageable for you.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 max-w-4xl mx-auto">
            {[
              "Salaried individuals",
              "Self employed individuals",
              "Side hustlers and small scale starters",
              "SASSA beneficiaries",
            ].map((item) => (
              <div key={item} className="bg-white rounded-2xl p-6 border border-[#0a1628]/8 text-center hover:border-[#d4a843]/30 hover:shadow-md transition-all">
                <CheckCircle className="w-7 h-7 text-[#2a7a3a] mx-auto mb-3" />
                <p className="font-medium text-[#0a1628] text-sm leading-relaxed">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Compliance Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-[#2a7a3a] font-semibold text-sm uppercase tracking-wider mb-3">Full disclosure</p>
              <h2 className="text-4xl font-bold text-[#0a1628] mb-5">You will always see everything before you confirm.</h2>
              <p className="text-[#0a1628]/70 leading-relaxed mb-6">
                Before you accept any offer, we display a complete breakdown of all costs. You must confirm this before your application continues. There are no hidden additions after the fact.
              </p>
              <div className="grid grid-cols-2 gap-3">
                {complianceItems.map((item) => (
                  <div key={item} className="flex items-center gap-2 text-sm text-[#0a1628]/80">
                    <CheckCircle className="w-4 h-4 text-[#2a7a3a] shrink-0" />
                    {item}
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              {[
                { icon: ShieldCheck, title: "Affordability check", desc: "We assess whether repayment is realistic for your situation before making any offer." },
                { icon: Eye, title: "Transparent pricing", desc: "Every fee, every cost, every instalment is shown before you commit to anything." },
                { icon: Clock, title: "Clear repayment terms", desc: "One agreed plan with a fixed end date. No open ended commitments." },
              ].map((item) => (
                <div key={item.title} className="flex items-start gap-4 p-5 rounded-2xl bg-[#f8f9fc] border border-[#0a1628]/8">
                  <div className="w-10 h-10 rounded-xl bg-[#0a1628] flex items-center justify-center shrink-0">
                    <item.icon className="w-5 h-5 text-[#d4a843]" />
                  </div>
                  <div>
                    <h4 className="font-bold text-[#0a1628] mb-1">{item.title}</h4>
                    <p className="text-[#0a1628]/60 text-sm leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-[#0a1628] to-[#122952] text-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-white mb-4">Ready to apply?</h2>
          <p className="text-white/70 mb-8 max-w-md mx-auto">Complete your application online. Your full repayment is shown before you accept anything.</p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link href="/apply" className="px-8 py-4 bg-gradient-to-r from-[#d4a843] to-[#f0c255] text-[#0a1628] font-bold rounded-xl hover:shadow-lg transition-all">
              Apply Now
            </Link>
            <Link href="/contact" className="px-8 py-4 border border-white/25 text-white rounded-xl hover:bg-white/8 transition-all">
              Ask a Question
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
