import { Link } from "wouter";
import { ArrowRight, Shield, Clock, Award, ChevronRight, CheckCircle } from "lucide-react";
import { useUserAuth } from "@/lib/auth";

const services = [
  {
    icon: "💼",
    title: "Personal Loans",
    desc: "Flexible personal loans tailored to your needs, with competitive rates and fast approval.",
    amount: "Up to R500,000",
  },
  {
    icon: "🏢",
    title: "Business Loans",
    desc: "Fuel your business growth with our business financing solutions for SMEs and corporates.",
    amount: "Up to R5,000,000",
  },
  {
    icon: "📊",
    title: "Credit Assistance",
    desc: "Expert credit counseling and assistance to help you manage debt and improve your financial health.",
    amount: "Tailored solutions",
  },
];

const highlights = [
  { icon: Clock, title: "Fast Approval", desc: "Get a decision within 24 hours. We respect your time and urgency." },
  { icon: Shield, title: "Secure & Trusted", desc: "Fully regulated and compliant. Your data and finances are always protected." },
  { icon: Award, title: "Competitive Rates", desc: "Transparent interest rates tailored to your financial profile and needs." },
];

const benefits = [
  "No hidden fees — full transparency on all costs",
  "NCR registered and POPIA compliant",
  "Dedicated advisor assigned to your application",
  "Flexible repayment terms to suit your situation",
  "Secure online application — takes under 10 minutes",
];

export default function Home() {
  const { user, isUserAuthenticated } = useUserAuth();

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative min-h-screen bg-gradient-to-br from-[#0a1628] via-[#0d1f3c] to-[#122952] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-[#d4a843]/5 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 left-1/3 w-64 h-64 bg-blue-500/5 rounded-full blur-3xl" />
          <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.05) 1px, transparent 0)", backgroundSize: "40px 40px" }} />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-32">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#d4a843]/10 border border-[#d4a843]/20 text-[#d4a843] text-sm font-medium mb-6">
              <Shield className="w-3.5 h-3.5" />
              NCR Registered Financial Partner
            </div>

            {isUserAuthenticated && (
              <p className="text-[#d4a843] font-semibold mb-2">Welcome back, {user?.name}.</p>
            )}

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
              Fast & Reliable
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#d4a843] to-[#f0c255]">
                Financial Solutions
              </span>
            </h1>

            <p className="text-xl text-white/70 mb-8 leading-relaxed max-w-xl">
              Whether you need a personal loan, business financing, or credit assistance, we deliver fast approvals and transparent terms — because your financial goals matter.
            </p>

            <div className="flex flex-wrap gap-4">
              <Link
                href="/apply"
                className="group flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-[#d4a843] to-[#f0c255] text-[#0a1628] font-bold rounded-lg hover:shadow-lg hover:shadow-[#d4a843]/20 transition-all"
              >
                Apply Now
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/services"
                className="flex items-center gap-2 px-8 py-4 border border-white/20 text-white rounded-lg hover:bg-white/5 hover:border-white/40 transition-all"
              >
                View Services
                <ChevronRight className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </div>

        {/* Key commitments bar */}
        <div className="absolute bottom-0 left-0 right-0 bg-white/5 border-t border-white/10 backdrop-blur-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { value: "24hrs", label: "Decision Time" },
                { value: "100%", label: "Transparent Fees" },
                { value: "Secure", label: "Encrypted Applications" },
                { value: "NCR", label: "Registered & Compliant" },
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

      {/* Why Choose Us */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-[#0a1628] mb-4">Why Choose Unicorn Financial?</h2>
            <p className="text-[#0a1628]/60 max-w-xl mx-auto">We combine expertise, speed, and transparency to deliver financial solutions that work for you.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {highlights.map((item) => (
              <div key={item.title} className="text-center p-8 rounded-2xl border border-[#0a1628]/8 hover:shadow-xl hover:border-[#d4a843]/20 transition-all group">
                <div className="w-14 h-14 rounded-full bg-[#0a1628]/5 group-hover:bg-[#d4a843]/10 flex items-center justify-center mx-auto mb-5 transition-colors">
                  <item.icon className="w-7 h-7 text-[#0a1628] group-hover:text-[#d4a843] transition-colors" />
                </div>
                <h3 className="text-xl font-bold text-[#0a1628] mb-2">{item.title}</h3>
                <p className="text-[#0a1628]/60 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-20 bg-[#f8f9fc]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-[#0a1628] mb-4">Our Financial Services</h2>
            <p className="text-[#0a1628]/60 max-w-xl mx-auto">Comprehensive financial solutions designed to meet your personal and business needs.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            {services.map((svc) => (
              <div key={svc.title} className="bg-white rounded-2xl p-8 border border-[#0a1628]/8 hover:shadow-xl hover:border-[#d4a843]/30 transition-all group">
                <div className="text-4xl mb-4">{svc.icon}</div>
                <h3 className="text-xl font-bold text-[#0a1628] mb-2">{svc.title}</h3>
                <p className="text-[#0a1628]/60 text-sm leading-relaxed mb-4">{svc.desc}</p>
                <div className="text-[#d4a843] font-semibold text-sm mb-5">{svc.amount}</div>
                <Link
                  href="/apply"
                  className="block text-center px-6 py-2.5 bg-[#0a1628] text-white rounded-lg text-sm font-medium hover:bg-[#122952] transition-colors"
                >
                  Apply Now
                </Link>
              </div>
            ))}
          </div>
          <div className="text-center">
            <Link href="/services" className="inline-flex items-center gap-2 text-[#d4a843] font-semibold hover:gap-3 transition-all">
              View All Services <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-[#0a1628] mb-4">Our Commitment to You</h2>
              <p className="text-[#0a1628]/60 mb-8 leading-relaxed">
                At Unicorn Financial, every client receives professional, ethical service with full transparency. Here's what you can expect when you work with us:
              </p>
              <ul className="space-y-4">
                {benefits.map((benefit) => (
                  <li key={benefit} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-[#d4a843] shrink-0 mt-0.5" />
                    <span className="text-[#0a1628]/80 text-sm">{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-gradient-to-br from-[#0a1628] to-[#122952] rounded-2xl p-10 text-white">
              <h3 className="text-2xl font-bold mb-4">Ready to Get Started?</h3>
              <p className="text-white/70 mb-6 leading-relaxed">
                Complete your application online in minutes. Our team reviews every application personally and will contact you with a decision.
              </p>
              <Link
                href={isUserAuthenticated ? "/apply" : "/signup"}
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-gradient-to-r from-[#d4a843] to-[#f0c255] text-[#0a1628] font-bold rounded-lg hover:shadow-lg transition-all"
              >
                {isUserAuthenticated ? "Apply Now" : "Create Account & Apply"}
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-[#0a1628] to-[#122952]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-4">Apply Online Today</h2>
          <p className="text-white/70 mb-8 max-w-xl mx-auto">Complete your application in minutes. Get a decision within 24 hours. No hidden fees, no surprises.</p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link
              href="/apply"
              className="px-8 py-4 bg-gradient-to-r from-[#d4a843] to-[#f0c255] text-[#0a1628] font-bold rounded-lg hover:shadow-lg transition-all"
            >
              Start Your Application
            </Link>
            <Link
              href="/contact"
              className="px-8 py-4 border border-white/20 text-white rounded-lg hover:bg-white/5 transition-all"
            >
              Talk to an Advisor
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
