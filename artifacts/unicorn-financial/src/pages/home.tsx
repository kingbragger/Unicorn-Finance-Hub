import { Link } from "wouter";
import { ArrowRight, Car, ShoppingBag, Target, FileText, Wallet, BookOpen, ReceiptText, Moon, ShieldCheck, Sprout, Users, TrendingUp, ChevronRight } from "lucide-react";
import { useUserAuth } from "@/lib/auth";

function GreenSwoosh() {
  return (
    <div className="absolute bottom-0 left-0 right-0 overflow-hidden leading-none">
      <svg viewBox="0 0 1440 56" preserveAspectRatio="none" className="w-full h-14 block">
        <polygon points="0,56 1440,0 1440,56" fill="#2e1065" />
        <polygon points="0,56 1440,14 1440,56" fill="#3b0764" opacity="0.6" />
      </svg>
    </div>
  );
}

function GoldLine() {
  return (
    <div className="flex items-center gap-1 mb-5">
      <div className="h-1 w-10 bg-[#d4a843] rounded-full" />
      <div className="h-1 w-4 bg-[#5b21b6] rounded-full" />
    </div>
  );
}

export default function Home() {
  const { isUserAuthenticated } = useUserAuth();

  return (
    <div className="min-h-screen font-sans">

      {/* ── PANEL 1: HERO ── */}
      <section className="relative min-h-screen bg-[#0a1628] overflow-hidden flex items-center">
        {/* Photo right half */}
        <div className="absolute inset-y-0 right-0 w-full lg:w-1/2">
          <img
            src="https://images.unsplash.com/photo-1561406636-b80293969660?auto=format&fit=crop&w=900&q=80"
            alt="South African woman looking forward with confidence"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0a1628] via-[#0a1628]/70 to-transparent lg:via-[#0a1628]/40" />
        </div>

        {/* Text content */}
        <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-10 lg:px-12 pt-28 sm:pt-36 pb-10 sm:pb-16 lg:pb-40 w-full">
          <div className="max-w-xl">
            <div className="mb-6 sm:mb-8">
              <img src="/logo.jpg" alt="Unicorn Financial Services" className="rounded-2xl bg-white object-contain shadow-xl" style={{height:"120px", width:"108px", padding:"8px"}} />
            </div>
            <GoldLine />
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white leading-tight mb-5">
              Sometimes all you need is{" "}
              <span className="text-[#d4a843]">a small push forward.</span>
            </h1>
            <p className="text-white/75 text-base sm:text-lg leading-relaxed mb-4">
              Life happens. Unexpected costs, opportunities, or moments where you just need a little support.
            </p>
            <p className="text-[#a78bfa] font-semibold text-sm sm:text-base mb-8 leading-relaxed">
              We're here to help you take that next step, simply and responsibly.
            </p>
            <div className="flex flex-wrap gap-3 sm:gap-4">
              <Link
                href={isUserAuthenticated ? "/apply" : "/signup"}
                className="flex items-center gap-2 px-6 sm:px-8 py-3 sm:py-4 bg-gradient-to-r from-[#d4a843] to-[#f0c255] text-[#0a1628] font-black rounded-xl hover:shadow-xl hover:shadow-[#d4a843]/25 transition-all text-sm sm:text-base"
              >
                Apply
                <ArrowRight className="w-5 h-5" />
              </Link>
              <a
                href="#how-it-works"
                className="flex items-center gap-2 px-6 sm:px-8 py-3 sm:py-4 border-2 border-white/25 text-white rounded-xl hover:border-white/50 hover:bg-white/5 transition-all text-sm sm:text-base font-semibold"
              >
                How it works
              </a>
            </div>

            {/* Stats — inline on mobile, absolute on large screens */}
            <div className="mt-10 flex flex-wrap gap-6 sm:gap-10 lg:hidden">
              {[
                { value: "R500", label: "Minimum" },
                { value: "R2000", label: "Maximum" },
                { value: "100%", label: "Transparent" },
                { value: "NCR", label: "Reg. Pending" },
              ].map((s) => (
                <div key={s.label}>
                  <div className="text-xl font-black text-[#d4a843]">{s.value}</div>
                  <div className="text-white/50 text-xs">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Stats bar — desktop only (absolute) */}
        <div className="absolute bottom-14 left-0 right-0 z-10 hidden lg:block">
          <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12">
            <div className="flex flex-wrap gap-10">
              {[
                { value: "R500", label: "Minimum" },
                { value: "R2000", label: "Maximum" },
                { value: "100%", label: "Transparent" },
                { value: "NCR", label: "Reg. Pending" },
              ].map((s) => (
                <div key={s.label}>
                  <div className="text-2xl font-black text-[#d4a843]">{s.value}</div>
                  <div className="text-white/50 text-xs">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <GreenSwoosh />
      </section>

      {/* ── PANEL 2: A SMALL AMOUNT CAN OPEN BIG DOORS ── */}
      <section className="relative bg-[#0d1f3c] overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 min-h-[600px]">

            {/* Text left */}
            <div className="flex flex-col justify-center py-20 pr-0 lg:pr-12 relative z-10">
              <GoldLine />
              <h2 className="text-5xl sm:text-6xl font-black text-white leading-tight mb-8">
                A small amount can{" "}
                <span className="text-[#a78bfa]">open</span>{" "}
                big doors.
              </h2>
              <div className="space-y-5 mb-8">
                {[
                  { icon: Car, text: "That taxi fare to your next interview." },
                  { icon: ShoppingBag, text: "That stock to start selling." },
                  { icon: Target, text: "That one step you've been waiting to take." },
                ].map((item) => (
                  <div key={item.text} className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-[#5b21b6]/30 border border-[#5b21b6]/50 flex items-center justify-center shrink-0">
                      <item.icon className="w-5 h-5 text-[#a78bfa]" />
                    </div>
                    <span className="text-white/80 font-medium">{item.text}</span>
                  </div>
                ))}
              </div>
              <div className="flex items-center gap-3 pt-6 border-t border-white/10">
                <Users className="w-5 h-5 text-[#a78bfa] shrink-0" />
                <span className="text-[#a78bfa] font-semibold">Sometimes it starts small.</span>
              </div>
            </div>

            {/* Photo right */}
            <div className="relative hidden lg:block">
              <img
                src="https://images.unsplash.com/photo-1605602517387-ec78b947335e?auto=format&fit=crop&w=800&q=80"
                alt="South African man ready for opportunity"
                className="absolute inset-0 w-full h-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-l from-transparent via-[#0d1f3c]/20 to-[#0d1f3c]/80" />
            </div>
          </div>
        </div>
        <GreenSwoosh />
      </section>

      {/* ── PANEL 3: BEFORE YOU TAKE ANY SHORT-TERM LOAN ── */}
      <section className="bg-white py-24">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

            {/* Photo left */}
            <div className="relative rounded-3xl overflow-hidden aspect-[4/5] hidden lg:block shadow-2xl">
              <img
                src="https://images.pexels.com/photos/5668879/pexels-photo-5668879.jpeg?auto=compress&cs=tinysrgb&w=800&q=80"
                alt="South African woman reviewing loan documents on laptop"
                className="w-full h-full object-cover object-top"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-[#0a1628]/80 to-transparent p-8">
                <div className="flex items-center gap-3">
                  <ShieldCheck className="w-6 h-6 text-[#a78bfa]" />
                  <span className="text-white font-bold">We believe in keeping things <span className="text-[#d4a843]">simple and transparent.</span></span>
                </div>
              </div>
            </div>

            {/* Content right */}
            <div>
              <GoldLine />
              <h2 className="text-4xl sm:text-5xl font-black text-[#0a1628] leading-tight mb-10">
                Before you take any short term loan:
              </h2>
              <div className="space-y-6">
                {[
                  {
                    icon: FileText,
                    title: "Know your full repayment",
                    desc: "Understand exactly what you will pay back.",
                  },
                  {
                    icon: Wallet,
                    title: "Only borrow what you can afford",
                    desc: "Borrow responsibly and stay in control.",
                  },
                  {
                    icon: BookOpen,
                    title: "Understand the terms clearly",
                    desc: "No hidden costs. No surprises.",
                  },
                ].map((item) => (
                  <div key={item.title} className="flex items-start gap-5">
                    <div className="w-12 h-12 rounded-2xl bg-[#5b21b6] flex items-center justify-center shrink-0 shadow-lg shadow-[#5b21b6]/20">
                      <item.icon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-black text-[#0a1628] text-lg mb-1">{item.title}</h3>
                      <p className="text-[#0a1628]/60 leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-10 p-5 rounded-2xl bg-[#0a1628] border-l-4 border-[#d4a843]">
                <p className="text-white/80 font-medium leading-relaxed">
                  We believe in keeping things <span className="text-[#d4a843] font-black">simple and transparent.</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── PANEL 4: SIMPLE. CLEAR. DESIGNED FOR YOU. ── */}
      <section id="how-it-works" className="relative bg-[#0a1628] overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 min-h-[640px]">

            {/* Content left */}
            <div className="flex flex-col justify-center py-20 pr-0 lg:pr-16 relative z-10">
              <GoldLine />
              <h2 className="text-6xl sm:text-7xl font-black leading-none mb-8">
                <span className="text-white block">Simple.</span>
                <span className="text-[#a78bfa] block">Clear.</span>
                <span className="text-white block">Designed</span>
                <span className="text-[#d4a843] block">for you.</span>
              </h2>

              <p className="text-white/70 mb-5 font-semibold">Access funds from</p>
              <div className="inline-flex items-center gap-3 px-6 py-3 rounded-xl bg-[#5b21b6] border border-[#a78bfa]/30 self-start mb-10">
                <span className="text-white font-black text-2xl">R500 to R2000</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
                {[
                  { icon: ReceiptText, label: "Clear repayment upfront" },
                  { icon: Moon, label: "Short term options" },
                  { icon: ShieldCheck, label: "Built for real needs" },
                ].map((item) => (
                  <div key={item.label} className="flex sm:flex-col items-center sm:items-center gap-3 sm:gap-0 bg-white/5 rounded-xl px-4 py-3 sm:py-4 sm:text-center">
                    <div className="w-10 h-10 rounded-xl bg-white/8 border border-white/10 flex items-center justify-center shrink-0 sm:mx-auto sm:mb-2">
                      <item.icon className="w-5 h-5 text-[#a78bfa]" />
                    </div>
                    <p className="text-white/70 text-sm leading-tight font-medium">{item.label}</p>
                  </div>
                ))}
              </div>

              <Link
                href={isUserAuthenticated ? "/apply" : "/signup"}
                className="flex items-center justify-center gap-2 px-6 py-4 bg-gradient-to-r from-[#d4a843] to-[#f0c255] text-[#0a1628] font-black rounded-xl hover:shadow-xl hover:shadow-[#d4a843]/25 transition-all text-sm uppercase tracking-wide"
              >
                <ChevronRight className="w-5 h-5" />
                Apply today and take your next step
              </Link>
            </div>

            {/* Photo right */}
            <div className="relative hidden lg:block">
              <img
                src="https://images.unsplash.com/photo-1680762556240-14bf288eb05e?auto=format&fit=crop&w=800&q=80"
                alt="Person holding cash after loan approval"
                className="absolute inset-0 w-full h-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-l from-transparent to-[#0a1628]/70" />
            </div>
          </div>
        </div>
        <GreenSwoosh />
      </section>

      {/* ── PANEL 5: START SMALL. GROWING WITH YOU. ── */}
      <section className="relative min-h-screen bg-[#0a1628] overflow-hidden flex items-center">
        {/* Full bg photo */}
        <div className="absolute inset-0">
          <img
            src="https://images.pexels.com/photos/14081797/pexels-photo-14081797.jpeg?auto=compress&cs=tinysrgb&w=1600&q=80"
            alt="Cape Town Table Mountain South Africa"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0a1628]/95 via-[#0a1628]/80 to-[#0a1628]/50" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-10 lg:px-12 py-28 w-full">
          <div className="max-w-2xl">
            <div className="mb-8">
              <img src="/logo.jpg" alt="Unicorn Financial Services" className="h-18 w-auto rounded-xl bg-white p-1 object-contain" style={{height:"72px"}} />
            </div>
            <GoldLine />
            <h2 className="text-6xl sm:text-7xl lg:text-8xl font-black leading-none mb-10">
              <span className="text-white block">Start Small.</span>
              <span className="text-[#a78bfa] block">Growing</span>
              <span className="text-[#d4a843] block">With You.</span>
            </h2>

            <div className="flex flex-wrap gap-8 mb-10">
              {[
                { icon: Sprout, label: "One step." },
                { icon: Users, label: "One decision." },
                { icon: TrendingUp, label: "One opportunity." },
              ].map((item) => (
                <div key={item.label} className="flex items-center gap-2">
                  <item.icon className="w-5 h-5 text-[#a78bfa]" />
                  <span className="text-white/80 font-semibold">{item.label}</span>
                </div>
              ))}
            </div>

            <p className="text-white/75 text-xl leading-relaxed mb-3">
              We believe progress doesn't have to start big.
            </p>
            <p className="text-white/75 text-xl leading-relaxed mb-10">
              And we're here for{" "}
              <span className="text-[#d4a843] font-bold">that journey.</span>
            </p>

            <Link
              href={isUserAuthenticated ? "/apply" : "/signup"}
              className="inline-flex items-center gap-2 px-10 py-5 bg-gradient-to-r from-[#d4a843] to-[#f0c255] text-[#0a1628] font-black rounded-xl hover:shadow-xl hover:shadow-[#d4a843]/25 transition-all text-lg"
            >
              Apply Now
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
