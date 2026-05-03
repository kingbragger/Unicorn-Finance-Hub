import { Link } from "wouter";
import { ArrowRight, CheckCircle, Briefcase, Sprout, TrendingUp, BookOpen, ShieldCheck, Eye, Users, Clock } from "lucide-react";
import { useUserAuth } from "@/lib/auth";

const valueCards = [
  {
    icon: Briefcase,
    title: "Getting to a job interview",
    desc: "Transport, clothing, or anything you need to show up ready.",
  },
  {
    icon: Sprout,
    title: "Starting something small",
    desc: "Buy stock, cover setup costs, or take that first step forward.",
  },
  {
    icon: TrendingUp,
    title: "Taking the next step",
    desc: "Small moves add up. We help you make them happen.",
  },
];

const guidanceTips = [
  { icon: Eye, text: "Know your full repayment before you accept" },
  { icon: BookOpen, text: "Only borrow what you can afford to repay" },
  { icon: ShieldCheck, text: "Understand your terms clearly upfront" },
];

const whyUs = [
  "Simple application",
  "Clear repayment upfront",
  "No hidden costs",
  "Built for short term needs",
  "Designed with real people in mind",
];

const whoFor = [
  "Salaried individuals",
  "Self employed individuals",
  "Side hustlers and small scale starters",
  "SASSA beneficiaries",
];

const howItWorks = [
  { step: "01", title: "Apply online", desc: "Complete a simple online application in minutes." },
  { step: "02", title: "Upload your details", desc: "Share the information we need to assess your application." },
  { step: "03", title: "We assess affordability", desc: "We review what is manageable for you before any offer is made." },
  { step: "04", title: "Get a response", desc: "If approved, funds are paid directly to you." },
];

export default function Home() {
  const { user, isUserAuthenticated } = useUserAuth();

  return (
    <div className="min-h-screen">

      {/* Hero */}
      <section className="relative min-h-screen bg-gradient-to-br from-[#0a1628] via-[#0d1f3c] to-[#122952] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-[#d4a843]/6 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 left-1/3 w-72 h-72 bg-[#2a7a3a]/8 rounded-full blur-3xl" />
          <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.05) 1px, transparent 0)", backgroundSize: "40px 40px" }} />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-40">
          <div className="max-w-2xl">
            {isUserAuthenticated && (
              <p className="text-[#d4a843] font-semibold mb-3 text-sm">Welcome back, {user?.name}.</p>
            )}

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
              A little help can
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#d4a843] to-[#f0c255]">
                go a long way.
              </span>
            </h1>

            <p className="text-xl text-white/70 mb-4 leading-relaxed">
              Access funds from R500 to R2000 simply, clearly, and on your terms.
            </p>

            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#2a7a3a]/20 border border-[#2a7a3a]/40 text-[#5cb870] text-sm font-medium mb-10">
              <Clock className="w-3.5 h-3.5" />
              We are currently preparing for launch. Applications will open soon.
            </div>

            <div className="flex flex-wrap gap-4">
              <Link
                href="/apply"
                className="group flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-[#d4a843] to-[#f0c255] text-[#0a1628] font-bold rounded-xl hover:shadow-lg hover:shadow-[#d4a843]/20 transition-all"
              >
                Apply
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="#how-it-works"
                className="flex items-center gap-2 px-8 py-4 border border-white/25 text-white rounded-xl hover:bg-white/8 hover:border-white/40 transition-all"
              >
                How it works
              </Link>
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 bg-white/5 border-t border-white/10 backdrop-blur-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { value: "R500", label: "Minimum Access" },
                { value: "R2000", label: "Maximum Access" },
                { value: "100%", label: "Transparent Fees" },
                { value: "Secure", label: "Encrypted Applications" },
              ].map((item) => (
                <div key={item.label} className="text-center">
                  <div className="text-2xl font-bold text-[#d4a843]">{item.value}</div>
                  <div className="text-white/60 text-sm mt-0.5">{item.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Value Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-4">
            <p className="text-[#2a7a3a] font-semibold text-sm uppercase tracking-wider mb-3">What it can unlock</p>
            <h2 className="text-4xl font-bold text-[#0a1628] mb-4">Not just for getting by, but for getting ahead.</h2>
            <p className="text-[#0a1628]/60 max-w-xl mx-auto leading-relaxed">Access to small amounts of money can unlock real opportunities.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-14">
            {valueCards.map((card) => (
              <div key={card.title} className="group p-8 rounded-2xl border border-[#0a1628]/8 hover:border-[#d4a843]/30 hover:shadow-xl transition-all bg-white">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#0a1628] to-[#122952] flex items-center justify-center mb-6 group-hover:from-[#d4a843] group-hover:to-[#f0c255] transition-all">
                  <card.icon className="w-7 h-7 text-[#d4a843] group-hover:text-[#0a1628] transition-colors" />
                </div>
                <h3 className="text-xl font-bold text-[#0a1628] mb-3">{card.title}</h3>
                <p className="text-[#0a1628]/60 leading-relaxed text-sm">{card.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-24 bg-[#f8f9fc]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="text-[#2a7a3a] font-semibold text-sm uppercase tracking-wider mb-3">The process</p>
            <h2 className="text-4xl font-bold text-[#0a1628] mb-4">No complicated process. Just clear steps.</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {howItWorks.map((step) => (
              <div key={step.step} className="bg-white rounded-2xl p-8 border border-[#0a1628]/8 hover:shadow-lg transition-all relative">
                <div className="text-5xl font-black text-[#0a1628]/6 absolute top-6 right-6">{step.step}</div>
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#d4a843] to-[#f0c255] flex items-center justify-center mb-5">
                  <span className="text-[#0a1628] font-bold text-sm">{step.step}</span>
                </div>
                <h3 className="text-lg font-bold text-[#0a1628] mb-2">{step.title}</h3>
                <p className="text-[#0a1628]/60 text-sm leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
          <p className="text-center text-[#0a1628]/60 mt-8 text-sm">If approved, funds are paid directly to you.</p>
        </div>
      </section>

      {/* Access Details + Who It's For */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">

            <div className="bg-gradient-to-br from-[#0a1628] to-[#122952] rounded-3xl p-10 text-white">
              <p className="text-[#d4a843] font-semibold text-sm uppercase tracking-wider mb-3">Access details</p>
              <h3 className="text-3xl font-bold mb-8">Simple and clear terms.</h3>
              <div className="space-y-5">
                <div className="flex justify-between items-center border-b border-white/10 pb-4">
                  <span className="text-white/70">Loan range</span>
                  <span className="font-bold text-[#d4a843]">R500 to R2000</span>
                </div>
                <div className="flex justify-between items-center border-b border-white/10 pb-4">
                  <span className="text-white/70">Repayment period</span>
                  <span className="font-bold">7 days to 3 months</span>
                </div>
                <div className="flex justify-between items-center border-b border-white/10 pb-4">
                  <span className="text-white/70">Repayment plan</span>
                  <span className="font-bold">One agreed plan</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-white/70">Full amount shown</span>
                  <span className="font-bold text-[#5cb870]">Before you accept</span>
                </div>
              </div>
            </div>

            <div>
              <p className="text-[#2a7a3a] font-semibold text-sm uppercase tracking-wider mb-3">Who it is for</p>
              <h3 className="text-3xl font-bold text-[#0a1628] mb-4">Designed for real people.</h3>
              <p className="text-[#0a1628]/60 leading-relaxed mb-8">Our service is designed for people who need short term financial support. If you have a source of income, we assess what is affordable for you.</p>
              <div className="grid grid-cols-1 gap-3 mb-8">
                {whoFor.map((item) => (
                  <div key={item} className="flex items-center gap-3 p-4 rounded-xl bg-[#f8f9fc] border border-[#0a1628]/8">
                    <CheckCircle className="w-5 h-5 text-[#2a7a3a] shrink-0" />
                    <span className="text-[#0a1628] font-medium text-sm">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-[#f8f9fc]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-[#2a7a3a] font-semibold text-sm uppercase tracking-wider mb-3">Why choose us</p>
              <h2 className="text-4xl font-bold text-[#0a1628] mb-6">Built around you.</h2>
              <p className="text-[#0a1628]/60 leading-relaxed mb-8">We built this service with real people in mind. No jargon, no pressure, no surprises.</p>
              <ul className="space-y-4">
                {whyUs.map((item) => (
                  <li key={item} className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-[#2a7a3a]/10 flex items-center justify-center shrink-0">
                      <CheckCircle className="w-4 h-4 text-[#2a7a3a]" />
                    </div>
                    <span className="text-[#0a1628]/80">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-4">
              <p className="text-[#d4a843] font-semibold text-sm uppercase tracking-wider mb-5">Borrow wisely</p>
              {guidanceTips.map((tip) => (
                <div key={tip.text} className="flex items-center gap-4 p-5 bg-white rounded-2xl border border-[#0a1628]/8 shadow-sm">
                  <div className="w-10 h-10 rounded-xl bg-[#d4a843]/10 flex items-center justify-center shrink-0">
                    <tip.icon className="w-5 h-5 text-[#d4a843]" />
                  </div>
                  <span className="text-[#0a1628] font-medium">{tip.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="text-[#2a7a3a] font-semibold text-sm uppercase tracking-wider mb-3">Pricing</p>
            <h2 className="text-4xl font-bold text-[#0a1628] mb-4">Simple and clear.</h2>
            <p className="text-[#0a1628]/60 max-w-xl mx-auto leading-relaxed">We keep pricing straightforward with no surprises. When you apply, you will always see your full repayment before you accept.</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
            <div className="space-y-4">
              {[
                { label: "Interest rate", value: "1% per month" },
                { label: "Once off initiation fee", value: "R150" },
                { label: "Monthly service fee", value: "R69 including VAT" },
              ].map((row) => (
                <div key={row.label} className="flex justify-between items-center p-5 rounded-2xl bg-[#f8f9fc] border border-[#0a1628]/8">
                  <span className="text-[#0a1628]/70 font-medium">{row.label}</span>
                  <span className="text-[#0a1628] font-bold text-lg">{row.value}</span>
                </div>
              ))}
            </div>

            <div className="bg-gradient-to-br from-[#0a1628] to-[#122952] rounded-3xl p-8 text-white">
              <p className="text-[#d4a843] font-semibold text-sm uppercase tracking-wider mb-2">Example</p>
              <h3 className="text-2xl font-bold mb-6">R1000 over 3 months</h3>
              <div className="space-y-3 mb-6">
                {[
                  { label: "Interest", value: "R30" },
                  { label: "Monthly fees", value: "R207" },
                  { label: "Once off fee", value: "R150" },
                ].map((row) => (
                  <div key={row.label} className="flex justify-between text-sm border-b border-white/10 pb-3">
                    <span className="text-white/70">{row.label}</span>
                    <span className="font-semibold">{row.value}</span>
                  </div>
                ))}
                <div className="flex justify-between pt-2">
                  <span className="text-white/70 font-medium">Total repayment</span>
                  <span className="font-black text-[#d4a843] text-xl">R1387</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/70 font-medium">Monthly instalment</span>
                  <span className="font-bold text-lg">R462.33</span>
                </div>
              </div>
              <p className="text-white/50 text-xs">You will always see your exact amount before confirming.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Responsible Approach */}
      <section className="py-24 bg-[#f8f9fc]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <p className="text-[#2a7a3a] font-semibold text-sm uppercase tracking-wider mb-3">Responsible lending</p>
            <h2 className="text-4xl font-bold text-[#0a1628] mb-4">We do not believe in putting people under pressure.</h2>
            <p className="text-[#0a1628]/60 leading-relaxed mb-10">Before anything is approved, we check affordability, review your information, and ensure repayment is manageable. If it does not make sense, we will not offer it.</p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-left">
              {[
                { icon: ShieldCheck, title: "Check affordability", desc: "We only offer what you can realistically repay." },
                { icon: Eye, title: "Review your information", desc: "Every application is assessed with care." },
                { icon: Users, title: "Ensure manageability", desc: "Repayment must work for your situation." },
              ].map((item) => (
                <div key={item.title} className="bg-white rounded-2xl p-6 border border-[#0a1628]/8">
                  <item.icon className="w-6 h-6 text-[#2a7a3a] mb-3" />
                  <h4 className="font-bold text-[#0a1628] mb-2">{item.title}</h4>
                  <p className="text-[#0a1628]/60 text-sm leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 bg-gradient-to-br from-[#0a1628] via-[#0d1f3c] to-[#122952]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-5xl font-bold text-white mb-4">Start Small.</h2>
          <p className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#d4a843] to-[#f0c255] mb-6">Growing With You.</p>
          <p className="text-white/70 mb-10 max-w-lg mx-auto leading-relaxed">We believe progress does not have to start big.</p>
          <Link
            href={isUserAuthenticated ? "/apply" : "/signup"}
            className="inline-flex items-center gap-2 px-10 py-5 bg-gradient-to-r from-[#d4a843] to-[#f0c255] text-[#0a1628] font-bold rounded-xl hover:shadow-lg hover:shadow-[#d4a843]/20 transition-all text-lg"
          >
            Apply Now
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>

    </div>
  );
}
