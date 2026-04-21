import { Link } from "wouter";
import { Shield, Target, Eye, CheckCircle, Award, Users, Clock, TrendingUp } from "lucide-react";

const whyUs = [
  { icon: Clock, title: "Fast Processing", desc: "24-hour approval decisions so you never wait long for the funds you need." },
  { icon: Shield, title: "Fully Regulated", desc: "Registered with the National Credit Regulator (NCR) and fully compliant with the NCA." },
  { icon: Award, title: "Expert Team", desc: "Over 50 dedicated financial professionals with decades of combined experience." },
  { icon: TrendingUp, title: "Competitive Rates", desc: "We offer some of the most competitive interest rates in the South African market." },
];

export default function About() {
  return (
    <div className="min-h-screen pt-16">
      {/* Hero */}
      <section className="bg-gradient-to-br from-[#0a1628] via-[#0d1f3c] to-[#122952] py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold text-white mb-4">About Unicorn Financial Services</h1>
          <p className="text-white/70 text-xl max-w-2xl mx-auto">
            A trusted financial partner helping individuals and businesses achieve their goals since 2010.
          </p>
        </div>
      </section>

      {/* Company Overview */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-[#0a1628] mb-6">Our Story</h2>
              <p className="text-[#0a1628]/70 leading-relaxed mb-4">
                Founded in 2010, Unicorn Financial Services has grown from a small lending office in Sandton to one of South Africa's most trusted financial services providers. We started with a simple belief: that everyone deserves access to fair, transparent, and fast financial solutions.
              </p>
              <p className="text-[#0a1628]/70 leading-relaxed mb-6">
                Over the past 14 years, we've helped over 15,000 clients access more than R2 billion in loan funding — from first-time home renovators to established enterprises expanding their operations. Our commitment to integrity and client-first service has made us a household name in responsible lending.
              </p>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { value: "15,000+", label: "Happy Clients" },
                  { value: "R2B+", label: "Loans Issued" },
                  { value: "14 Years", label: "In Business" },
                  { value: "50+", label: "Expert Staff" },
                ].map((s) => (
                  <div key={s.label} className="bg-[#f8f9fc] rounded-xl p-4">
                    <div className="text-2xl font-bold text-[#d4a843]">{s.value}</div>
                    <div className="text-[#0a1628]/60 text-sm">{s.label}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-gradient-to-br from-[#0a1628] to-[#122952] rounded-2xl p-10 text-white">
              <div className="w-16 h-16 rounded-2xl bg-[#d4a843]/20 flex items-center justify-center mb-6">
                <Users className="w-8 h-8 text-[#d4a843]" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Registered & Regulated</h3>
              <p className="text-white/70 leading-relaxed mb-4">
                Unicorn Financial Services is registered with the National Credit Regulator (NCR) under the National Credit Act, No. 34 of 2005. We operate with full transparency and adhere to all regulations governing responsible lending.
              </p>
              <div className="border-t border-white/10 pt-4 mt-4">
                <p className="text-white/50 text-sm">NCR Registration: NCRCP12345</p>
                <p className="text-white/50 text-sm">FSP License: 48123</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-[#f8f9fc]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white rounded-2xl p-8 border border-[#0a1628]/8">
              <div className="w-12 h-12 rounded-xl bg-[#0a1628] flex items-center justify-center mb-5">
                <Target className="w-6 h-6 text-[#d4a843]" />
              </div>
              <h3 className="text-2xl font-bold text-[#0a1628] mb-4">Our Mission</h3>
              <p className="text-[#0a1628]/70 leading-relaxed">
                To provide fast, fair, and accessible financial solutions that empower individuals and businesses to achieve their goals, while maintaining the highest standards of ethical lending and customer service.
              </p>
              <ul className="mt-5 space-y-2">
                {["Fair and transparent pricing", "Responsible lending practices", "Client empowerment and education"].map((item) => (
                  <li key={item} className="flex items-center gap-2 text-sm text-[#0a1628]/70">
                    <CheckCircle className="w-4 h-4 text-[#d4a843] shrink-0" />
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
                To be South Africa's most trusted and innovative financial services provider — transforming how people access credit, manage debt, and build lasting financial security for themselves and their families.
              </p>
              <ul className="mt-5 space-y-2">
                {["Leading financial technology adoption", "Expanding access to underserved communities", "Building long-term client relationships"].map((item) => (
                  <li key={item} className="flex items-center gap-2 text-sm text-[#0a1628]/70">
                    <CheckCircle className="w-4 h-4 text-[#d4a843] shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-[#0a1628] mb-4">Why Choose Us</h2>
            <p className="text-[#0a1628]/60 max-w-xl mx-auto">We set the standard for responsible, transparent, and fast financial services.</p>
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
      <section className="py-16 bg-gradient-to-r from-[#0a1628] to-[#122952] text-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-white mb-4">Ready to work with us?</h2>
          <p className="text-white/70 mb-8">Apply today and experience the Unicorn Financial difference.</p>
          <Link href="/apply" className="inline-block px-8 py-4 bg-gradient-to-r from-[#d4a843] to-[#f0c255] text-[#0a1628] font-bold rounded-lg hover:shadow-lg transition-all">
            Apply for a Loan
          </Link>
        </div>
      </section>
    </div>
  );
}
