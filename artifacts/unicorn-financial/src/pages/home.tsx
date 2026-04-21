import { Link } from "wouter";
import { ArrowRight, Shield, Clock, Award, Users, ChevronRight, Star } from "lucide-react";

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

const stats = [
  { value: "15,000+", label: "Clients Served" },
  { value: "R2B+", label: "Loans Disbursed" },
  { value: "98%", label: "Approval Rate" },
  { value: "24hrs", label: "Fast Approval" },
];

const testimonials = [
  {
    name: "Thabo Molefe",
    role: "Small Business Owner",
    text: "Unicorn Financial helped me expand my business when I needed it most. The process was quick, transparent, and the team was incredibly supportive.",
    rating: 5,
  },
  {
    name: "Nomvula Dlamini",
    role: "Teacher",
    text: "I got a personal loan within 24 hours. The application was simple and the rates were fair. I highly recommend their services.",
    rating: 5,
  },
  {
    name: "Pieter van der Berg",
    role: "Entrepreneur",
    text: "Outstanding service! They understood my business needs and provided a flexible repayment plan that worked for my cash flow.",
    rating: 5,
  },
];

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen bg-gradient-to-br from-[#0a1628] via-[#0d1f3c] to-[#122952] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-[#d4a843]/5 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 left-1/3 w-64 h-64 bg-blue-500/5 rounded-full blur-3xl" />
          <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.05) 1px, transparent 0)", backgroundSize: "40px 40px" }} />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#d4a843]/10 border border-[#d4a843]/20 text-[#d4a843] text-sm font-medium mb-6">
              <Shield className="w-3.5 h-3.5" />
              Trusted Financial Partner Since 2010
            </div>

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

        {/* Stats bar */}
        <div className="absolute bottom-0 left-0 right-0 bg-white/5 border-t border-white/10 backdrop-blur-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
              {stats.map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className="text-2xl font-bold text-[#d4a843]">{stat.value}</div>
                  <div className="text-white/60 text-sm mt-0.5">{stat.label}</div>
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
            {[
              { icon: Clock, title: "Fast Approval", desc: "Get a decision within 24 hours. We respect your time and urgency." },
              { icon: Shield, title: "Secure & Trusted", desc: "Fully regulated and compliant. Your data and finances are always protected." },
              { icon: Award, title: "Best Rates", desc: "Competitive interest rates tailored to your financial profile and needs." },
            ].map((item) => (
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

      {/* Testimonials */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-[#0a1628] mb-4">What Our Clients Say</h2>
            <p className="text-[#0a1628]/60 max-w-xl mx-auto">Real stories from people we've helped achieve their financial goals.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <div key={t.name} className="bg-[#f8f9fc] rounded-2xl p-8 border border-[#0a1628]/5">
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-[#d4a843] text-[#d4a843]" />
                  ))}
                </div>
                <p className="text-[#0a1628]/70 text-sm leading-relaxed mb-6 italic">"{t.text}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#0a1628]/10 flex items-center justify-center">
                    <Users className="w-5 h-5 text-[#0a1628]/40" />
                  </div>
                  <div>
                    <div className="font-semibold text-[#0a1628] text-sm">{t.name}</div>
                    <div className="text-[#0a1628]/50 text-xs">{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-[#0a1628] to-[#122952]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-4">Ready to Get Started?</h2>
          <p className="text-white/70 mb-8 max-w-xl mx-auto">Apply online in minutes. Get a decision within 24 hours. No hidden fees.</p>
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
