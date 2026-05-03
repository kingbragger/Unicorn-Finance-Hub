import { Link } from "wouter";
import { Target, Eye, CheckCircle, ShieldCheck, Heart, Users } from "lucide-react";

const whyUs = [
  { icon: Target, title: "Simple process", desc: "No complicated forms or lengthy procedures. We keep it clear and straightforward." },
  { icon: ShieldCheck, title: "Responsible lending", desc: "We only offer what makes sense for your situation. If it does not work for you, we will not offer it." },
  { icon: Heart, title: "Designed for real people", desc: "Built with everyday people in mind, not just those with perfect financial histories." },
  { icon: Eye, title: "Full transparency", desc: "You see every cost before you accept. No hidden fees, no surprises after the fact." },
];

export default function About() {
  return (
    <div className="min-h-screen pt-16">
      {/* Hero */}
      <section className="bg-gradient-to-br from-[#0a1628] via-[#0d1f3c] to-[#122952] py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-[#d4a843] font-semibold text-sm uppercase tracking-wider mb-4">Our story</p>
          <h1 className="text-5xl font-bold text-white mb-5">About Unicorn Financial Services</h1>
          <p className="text-white/70 text-xl max-w-2xl mx-auto leading-relaxed">
            Access to money should open doors, not create more pressure.
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-[#5b21b6] font-semibold text-sm uppercase tracking-wider mb-3">Where we started</p>
              <h2 className="text-4xl font-bold text-[#0a1628] mb-6">A simple belief.</h2>
              <p className="text-[#0a1628]/70 leading-relaxed mb-5">
                We started Unicorn Financial Services with a simple belief: access to money should open doors, not create more pressure.
              </p>
              <p className="text-[#0a1628]/70 leading-relaxed mb-5">
                For many people, small amounts of money can make a big difference. Not just to get through the day, but to take a step forward.
              </p>
              <p className="text-[#0a1628]/70 leading-relaxed mb-8">
                That could mean attending an interview, buying stock to sell, or starting something small. We are here to support that journey responsibly, simply, and with respect.
              </p>
              <ul className="space-y-3">
                {[
                  "Getting to a job interview",
                  "Buying stock to sell",
                  "Starting something small",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3 text-[#0a1628]/80">
                    <CheckCircle className="w-5 h-5 text-[#5b21b6] shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-gradient-to-br from-[#0a1628] to-[#122952] rounded-3xl p-10 text-white">
              <div className="w-14 h-14 rounded-2xl bg-[#d4a843]/20 flex items-center justify-center mb-6">
                <Users className="w-7 h-7 text-[#d4a843]" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Registered and Compliant</h3>
              <p className="text-white/70 leading-relaxed mb-6">
                Unicorn Financial Services operates under the National Credit Act, No. 34 of 2005. We are committed to responsible lending, full transparency, and treating every client with respect.
              </p>
              <div className="border-t border-white/10 pt-5">
                <p className="text-white/50 text-sm">NCR Registration Number: Pending</p>
                <p className="text-white/50 text-sm mt-1">POPIA Compliant</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-24 bg-[#f8f9fc]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white rounded-2xl p-8 border border-[#0a1628]/8">
              <div className="w-12 h-12 rounded-xl bg-[#0a1628] flex items-center justify-center mb-5">
                <Target className="w-6 h-6 text-[#d4a843]" />
              </div>
              <h3 className="text-2xl font-bold text-[#0a1628] mb-4">Our Mission</h3>
              <p className="text-[#0a1628]/70 leading-relaxed">
                To provide short term financial support that is simple, responsible, and genuinely useful to people who need it most, without adding unnecessary pressure or complexity.
              </p>
              <ul className="mt-5 space-y-2">
                {["Fair and transparent pricing", "Responsible lending practices", "Clear communication at every step"].map((item) => (
                  <li key={item} className="flex items-center gap-2 text-sm text-[#0a1628]/70">
                    <CheckCircle className="w-4 h-4 text-[#5b21b6] shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-white rounded-2xl p-8 border border-[#0a1628]/8">
              <div className="w-12 h-12 rounded-xl bg-[#0a1628] flex items-center justify-center mb-5">
                <Eye className="w-6 h-6 text-[#d4a843]" />
              </div>
              <h3 className="text-2xl font-bold text-[#0a1628] mb-4">Our Vision</h3>
              <p className="text-[#0a1628]/70 leading-relaxed">
                To be the financial partner that everyday South Africans trust, one where applying for help feels straightforward, respectful, and free from judgment or pressure.
              </p>
              <ul className="mt-5 space-y-2">
                {["Building trust through transparency", "Expanding access to those who need it", "Growing with our clients responsibly"].map((item) => (
                  <li key={item} className="flex items-center gap-2 text-sm text-[#0a1628]/70">
                    <CheckCircle className="w-4 h-4 text-[#5b21b6] shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-[#5b21b6] font-semibold text-sm uppercase tracking-wider mb-3">Why choose us</p>
            <h2 className="text-4xl font-bold text-[#0a1628] mb-4">What sets us apart.</h2>
            <p className="text-[#0a1628]/60 max-w-xl mx-auto">We built this service around honesty, simplicity, and respect for the people we serve.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {whyUs.map((item) => (
              <div key={item.title} className="text-center p-6 rounded-2xl border border-[#0a1628]/8 hover:shadow-lg hover:border-[#d4a843]/20 transition-all">
                <div className="w-12 h-12 rounded-full bg-[#0a1628]/5 flex items-center justify-center mx-auto mb-4">
                  <item.icon className="w-6 h-6 text-[#d4a843]" />
                </div>
                <h3 className="font-bold text-[#0a1628] mb-2">{item.title}</h3>
                <p className="text-[#0a1628]/60 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-[#0a1628] to-[#122952] text-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-white mb-4">Ready to take the next step?</h2>
          <p className="text-white/70 mb-8 max-w-md mx-auto">Apply when our services open and experience a simpler way to access funds.</p>
          <Link href="/apply" className="inline-block px-8 py-4 bg-gradient-to-r from-[#d4a843] to-[#f0c255] text-[#0a1628] font-bold rounded-xl hover:shadow-lg transition-all">
            Apply Now
          </Link>
        </div>
      </section>
    </div>
  );
}
