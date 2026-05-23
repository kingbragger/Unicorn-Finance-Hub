import { useState } from "react";
import { Link } from "wouter";
import {
  Shield, Heart, Users, FileText, CheckCircle,
  ChevronDown, ChevronUp, ArrowRight, Clock,
  HeartHandshake, Banknote, UserCheck, Sparkles,
  Phone, AlertCircle,
} from "lucide-react";

function GoldLine({ centered = false }: { centered?: boolean }) {
  return (
    <div className={`flex items-center gap-1 mb-5 ${centered ? "justify-center" : ""}`}>
      <div className="h-1 w-10 bg-[#d4a843] rounded-full" />
      <div className="h-1 w-4 bg-[#5b21b6] rounded-full" />
    </div>
  );
}

function FAQItem({ question, answer }: { question: string; answer: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border border-white/10 rounded-xl overflow-hidden">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-6 py-4 text-left bg-white/5 hover:bg-white/8 transition-colors"
      >
        <span className="text-white font-semibold">{question}</span>
        {open
          ? <ChevronUp className="w-5 h-5 text-[#d4a843] shrink-0" />
          : <ChevronDown className="w-5 h-5 text-[#d4a843] shrink-0" />}
      </button>
      {open && (
        <div className="px-6 py-4 bg-white/3 border-t border-white/10">
          <p className="text-white/70 leading-relaxed">{answer}</p>
        </div>
      )}
    </div>
  );
}

const BENEFITS = [
  { icon: Banknote, title: "Affordable monthly premiums", desc: "Plans designed to fit within everyday budgets without financial strain." },
  { icon: Heart, title: "Cover for you and your loved ones", desc: "Extend protection to the people who matter most to you." },
  { icon: UserCheck, title: "Simple sign-up process", desc: "Straightforward application with no unnecessary complexity." },
  { icon: Sparkles, title: "Flexible cover options", desc: "Choose a plan that suits your family's specific needs." },
  { icon: HeartHandshake, title: "Support when families need it most", desc: "Dignified assistance during the most difficult moments." },
];

const WHO_COVERED = [
  { label: "Yourself", icon: "👤" },
  { label: "Your spouse or partner", icon: "👫" },
  { label: "Children", icon: "👶" },
  { label: "Parents", icon: "👴" },
  { label: "Extended family members", icon: "👨‍👩‍👧‍👦" },
];

const STEPS = [
  { step: "01", title: "Choose a cover option", desc: "Select the plan that best fits your needs and budget." },
  { step: "02", title: "Complete a simple application", desc: "Fill in a straightforward form — no complicated paperwork." },
  { step: "03", title: "Submit required documents", desc: "Provide the necessary documentation for processing." },
  { step: "04", title: "Receive confirmation of your cover", desc: "Get confirmation and have peace of mind going forward." },
];

const FAQS = [
  { q: "Who can apply?", a: "South African residents who meet the application requirements." },
  { q: "Can I cover family members?", a: "Yes, depending on the selected cover option, you may be able to cover your spouse, children, parents, and extended family members." },
  { q: "How are premiums paid?", a: "Premiums may be paid monthly via debit order or approved payment methods." },
  { q: "Is there a waiting period?", a: "Waiting periods may apply depending on the policy terms and conditions." },
  { q: "How do claims work?", a: "Claims will be processed according to the policy terms and required documentation." },
];

export default function FuneralCover() {
  return (
    <div className="min-h-screen font-sans">

      {/* ── HERO ── */}
      <section className="relative min-h-[85vh] bg-[#0a1628] overflow-hidden flex items-center">
        <div className="absolute inset-0">
          <img
            src="https://images.pexels.com/photos/33769388/pexels-photo-33769388/free-photo-of-happy-family-portrait-on-outdoor-steps.jpeg?auto=compress&cs=tinysrgb&w=1600&q=80"
            alt="South African family together"
            className="w-full h-full object-cover object-top"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0a1628]/97 via-[#0a1628]/85 to-[#0a1628]/50" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-10 lg:px-12 pt-36 pb-32 w-full">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#5b21b6]/30 border border-[#a78bfa]/30 text-[#a78bfa] text-sm font-semibold mb-6">
              <Shield className="w-4 h-4" />
              Family Protection Plans
            </div>
            <GoldLine />
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black text-white leading-tight mb-6">
              Protect What<br />
              <span className="text-[#d4a843]">Matters Most.</span>
            </h1>
            <p className="text-white/75 text-lg leading-relaxed mb-10">
              Simple funeral cover designed to support you and your loved ones when it matters most.
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href="#how-it-works"
                className="flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-[#d4a843] to-[#f0c255] text-[#0a1628] font-black rounded-xl hover:shadow-xl hover:shadow-[#d4a843]/25 transition-all text-base"
              >
                Learn More
                <ArrowRight className="w-5 h-5" />
              </a>
              <button
                disabled
                className="flex items-center gap-2 px-8 py-4 border-2 border-white/20 text-white/50 rounded-xl cursor-not-allowed text-base font-semibold"
              >
                <Clock className="w-5 h-5" />
                Coming Soon
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ── INTRODUCTION ── */}
      <section className="bg-white py-24">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative rounded-3xl overflow-hidden aspect-[4/3] hidden lg:block shadow-2xl">
              <img
                src="https://images.pexels.com/photos/30660790/pexels-photo-30660790/free-photo-of-happy-family-embracing-in-sunlit-field.jpeg?auto=compress&cs=tinysrgb&w=800&q=80"
                alt="Family embracing in sunlit field"
                className="w-full h-full object-cover object-center"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-[#0a1628]/80 to-transparent p-8">
                <div className="flex items-center gap-3">
                  <HeartHandshake className="w-6 h-6 text-[#d4a843]" />
                  <span className="text-white font-bold">Supporting families with <span className="text-[#d4a843]">dignity and care.</span></span>
                </div>
              </div>
            </div>
            <div>
              <GoldLine />
              <h2 className="text-4xl sm:text-5xl font-black text-[#0a1628] leading-tight mb-6">
                Family protection made accessible.
              </h2>
              <p className="text-[#0a1628]/70 text-lg leading-relaxed mb-5">
                Life is unpredictable, but preparing for your family's future shouldn't be complicated.
              </p>
              <p className="text-[#0a1628]/70 leading-relaxed mb-8">
                Our Family Protection Plans are designed to help everyday South Africans access simple and affordable funeral cover with dignity and peace of mind.
              </p>
              <div className="p-5 rounded-2xl bg-[#0a1628] border-l-4 border-[#d4a843]">
                <p className="text-white/80 font-medium leading-relaxed">
                  We believe in protecting the people you are building for — <span className="text-[#d4a843] font-black">with dignity and confidence.</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── KEY BENEFITS ── */}
      <section className="relative bg-[#0d1f3c] py-24 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12">
          <div className="text-center mb-14">
            <GoldLine centered />
            <p className="text-[#a78bfa] text-sm font-semibold uppercase tracking-widest mb-3">Why choose funeral cover</p>
            <h2 className="text-4xl sm:text-5xl font-black text-white leading-tight">
              Built around <span className="text-[#d4a843]">real families.</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {BENEFITS.map((b) => (
              <div key={b.title} className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:bg-white/8 transition-colors">
                <div className="w-12 h-12 rounded-xl bg-[#5b21b6]/40 border border-[#a78bfa]/20 flex items-center justify-center mb-4">
                  <b.icon className="w-6 h-6 text-[#a78bfa]" />
                </div>
                <h3 className="text-white font-bold text-lg mb-2">{b.title}</h3>
                <p className="text-white/60 text-sm leading-relaxed">{b.desc}</p>
              </div>
            ))}
            <div className="bg-gradient-to-br from-[#d4a843]/20 to-[#d4a843]/5 border border-[#d4a843]/30 rounded-2xl p-6 flex flex-col justify-center">
              <div className="text-[#d4a843] font-black text-2xl mb-2">Start Small.</div>
              <div className="text-white font-black text-2xl">Growing With You.</div>
              <p className="text-white/50 text-sm mt-3 leading-relaxed">Your family's security is our priority.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── WHO CAN BE COVERED ── */}
      <section className="bg-white py-24">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <GoldLine />
              <p className="text-[#5b21b6] text-sm font-semibold uppercase tracking-widest mb-3">Coverage options</p>
              <h2 className="text-4xl sm:text-5xl font-black text-[#0a1628] leading-tight mb-6">
                Who can be <span className="text-[#5b21b6]">covered?</span>
              </h2>
              <p className="text-[#0a1628]/60 leading-relaxed mb-10">
                Our family protection plans are designed to cover the people you care about most, keeping the whole family protected under one plan.
              </p>
              <div className="space-y-3">
                {WHO_COVERED.map((item) => (
                  <div key={item.label} className="flex items-center gap-4 p-4 rounded-xl bg-[#0a1628]/3 border border-[#0a1628]/8 hover:bg-[#5b21b6]/5 transition-colors">
                    <span className="text-2xl">{item.icon}</span>
                    <span className="font-semibold text-[#0a1628]">{item.label}</span>
                    <CheckCircle className="w-5 h-5 text-[#5b21b6] ml-auto" />
                  </div>
                ))}
              </div>
            </div>
            <div className="relative rounded-3xl overflow-hidden aspect-square hidden lg:block shadow-2xl">
              <img
                src="https://images.pexels.com/photos/1128318/pexels-photo-1128318.jpeg?auto=compress&cs=tinysrgb&w=800&q=80"
                alt="Family together outdoors"
                className="w-full h-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a1628]/60 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6">
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
                  <p className="text-white font-bold text-sm">One plan. The whole family covered.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section id="how-it-works" className="relative bg-[#0a1628] py-24 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12">
          <div className="text-center mb-14">
            <GoldLine centered />
            <p className="text-[#a78bfa] text-sm font-semibold uppercase tracking-widest mb-3">Simple process</p>
            <h2 className="text-4xl sm:text-5xl font-black text-white">
              How it <span className="text-[#d4a843]">works.</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {STEPS.map((s, i) => (
              <div key={s.step} className="relative">
                {i < STEPS.length - 1 && (
                  <div className="hidden lg:block absolute top-8 left-full w-full h-px bg-[#d4a843]/20 z-0" style={{ width: "calc(100% - 2rem)", left: "calc(100% + 0rem)" }} />
                )}
                <div className="bg-white/5 border border-white/10 rounded-2xl p-6 relative z-10">
                  <div className="text-4xl font-black text-[#d4a843]/30 mb-3">{s.step}</div>
                  <div className="w-10 h-10 rounded-xl bg-[#5b21b6] flex items-center justify-center mb-4">
                    {i === 0 && <Shield className="w-5 h-5 text-white" />}
                    {i === 1 && <FileText className="w-5 h-5 text-white" />}
                    {i === 2 && <UserCheck className="w-5 h-5 text-white" />}
                    {i === 3 && <CheckCircle className="w-5 h-5 text-white" />}
                  </div>
                  <h3 className="text-white font-bold mb-2">{s.title}</h3>
                  <p className="text-white/55 text-sm leading-relaxed">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── WHY CHOOSE US ── */}
      <section className="relative bg-[#0d1f3c] overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 min-h-[560px]">
            <div className="flex flex-col justify-center py-20 pr-0 lg:pr-16 relative z-10">
              <GoldLine />
              <h2 className="text-4xl sm:text-5xl font-black text-white leading-tight mb-6">
                We believe financial support is about <span className="text-[#d4a843]">more than today.</span>
              </h2>
              <p className="text-white/70 leading-relaxed mb-5">
                It's about protecting the people you're building for and helping families move forward with dignity and confidence.
              </p>
              <div className="flex items-center gap-3 pt-6 border-t border-white/10">
                <Heart className="w-5 h-5 text-[#a78bfa] shrink-0" />
                <span className="text-[#a78bfa] font-semibold">Start Small. Growing With You.</span>
              </div>
            </div>
            <div className="relative hidden lg:block">
              <img
                src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=800&q=80"
                alt="Family bond and support"
                className="absolute inset-0 w-full h-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-l from-transparent via-[#0d1f3c]/20 to-[#0d1f3c]/80" />
            </div>
          </div>
        </div>
      </section>

      {/* ── COMPLIANCE NOTICE ── */}
      <section className="bg-white py-14">
        <div className="max-w-4xl mx-auto px-6 sm:px-10 lg:px-12">
          <div className="flex items-start gap-4 p-6 rounded-2xl bg-[#5b21b6]/5 border border-[#5b21b6]/20">
            <AlertCircle className="w-6 h-6 text-[#5b21b6] shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-semibold text-[#5b21b6] mb-1">Important Compliance Notice</p>
              <p className="text-[#0a1628]/70 text-sm leading-relaxed">
                Funeral cover products will be offered in partnership with licensed insurance providers and authorised underwriters.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="bg-[#0a1628] py-24">
        <div className="max-w-3xl mx-auto px-6 sm:px-10 lg:px-12">
          <div className="text-center mb-12">
            <GoldLine centered />
            <p className="text-[#a78bfa] text-sm font-semibold uppercase tracking-widest mb-3">Common questions</p>
            <h2 className="text-4xl sm:text-5xl font-black text-white">
              Frequently asked <span className="text-[#d4a843]">questions.</span>
            </h2>
          </div>
          <div className="space-y-3">
            {FAQS.map((faq) => (
              <FAQItem key={faq.q} question={faq.q} answer={faq.a} />
            ))}
          </div>
        </div>
      </section>

      {/* ── FINAL CTA ── */}
      <section className="relative min-h-[60vh] bg-[#0a1628] overflow-hidden flex items-center">
        <div className="absolute inset-0">
          <img
            src="https://images.pexels.com/photos/1128318/pexels-photo-1128318.jpeg?auto=compress&cs=tinysrgb&w=1600&q=80"
            alt="Family outdoors South Africa"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0a1628]/97 via-[#0a1628]/85 to-[#0a1628]/60" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-10 lg:px-12 py-24 w-full">
          <div className="max-w-2xl">
            <GoldLine />
            <h2 className="text-5xl sm:text-6xl font-black text-white leading-tight mb-6">
              Start Protecting<br />
              <span className="text-[#d4a843]">What Matters Most.</span>
            </h2>
            <p className="text-white/70 text-lg leading-relaxed mb-10">
              Simple, accessible family protection designed around real people and real needs.
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href="#how-it-works"
                className="flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-[#d4a843] to-[#f0c255] text-[#0a1628] font-black rounded-xl hover:shadow-xl hover:shadow-[#d4a843]/25 transition-all text-base"
              >
                Learn More
                <ArrowRight className="w-5 h-5" />
              </a>
              <button
                disabled
                className="flex items-center gap-2 px-8 py-4 border-2 border-white/20 text-white/50 rounded-xl cursor-not-allowed text-base font-semibold"
              >
                <Clock className="w-5 h-5" />
                Coming Soon
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ── FOOTER DISCLAIMER ── */}
      <section className="bg-[#060e1c] py-10 border-t border-white/10">
        <div className="max-w-4xl mx-auto px-6 sm:px-10 lg:px-12">
          <p className="text-white/35 text-xs leading-relaxed text-center">
            Funeral cover products are subject to terms, conditions, waiting periods, and underwriting approval. Unicorn Financial Services is not an insurer and will partner with authorised financial service providers for funeral cover products.
          </p>
        </div>
      </section>

    </div>
  );
}
