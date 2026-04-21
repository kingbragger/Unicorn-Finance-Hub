import { Link } from "wouter";
import { ArrowRight, CheckCircle } from "lucide-react";

const services = [
  {
    id: "personal",
    icon: "👤",
    title: "Personal Loans",
    subtitle: "For your personal needs",
    description: "Whether you're covering an emergency, planning a wedding, funding education, or renovating your home — our personal loans offer flexible amounts and terms to fit your budget.",
    features: [
      "Loan amounts from R5,000 to R500,000",
      "Terms from 6 to 72 months",
      "Competitive fixed interest rates",
      "No collateral required",
      "24-hour approval decision",
      "Funds disbursed within 48 hours",
    ],
    requirements: ["South African ID", "3 months bank statements", "Proof of income", "Proof of residence"],
    badge: "Most Popular",
    badgeColor: "bg-[#d4a843] text-[#0a1628]",
  },
  {
    id: "business",
    icon: "🏢",
    title: "Business Loans",
    subtitle: "Grow your business",
    description: "Access the capital you need to grow your business, purchase equipment, manage cash flow, or seize new opportunities. Our business loans are designed for South African SMEs and corporates.",
    features: [
      "Loan amounts from R50,000 to R5,000,000",
      "Terms from 12 to 84 months",
      "Flexible repayment structures",
      "Invoice financing available",
      "Working capital solutions",
      "Equipment and asset financing",
    ],
    requirements: ["Business registration documents", "6 months business bank statements", "Financial statements", "Director IDs"],
    badge: "Best for SMEs",
    badgeColor: "bg-[#0a1628] text-white",
  },
  {
    id: "credit",
    icon: "📊",
    title: "Credit Assistance",
    subtitle: "Improve your financial health",
    description: "Our credit assistance program helps you understand, repair, and manage your credit profile. We work with you to develop a personalized plan to achieve financial freedom.",
    features: [
      "Free credit report analysis",
      "Personalized debt management plans",
      "Credit score improvement strategies",
      "Debt consolidation loans",
      "Ongoing financial counseling",
      "Legal advice on credit disputes",
    ],
    requirements: ["South African ID", "Recent credit report", "List of existing debts", "Monthly income details"],
    badge: "Expert Guidance",
    badgeColor: "bg-green-600 text-white",
  },
];

export default function Services() {
  return (
    <div className="min-h-screen pt-16">
      {/* Hero */}
      <section className="bg-gradient-to-br from-[#0a1628] via-[#0d1f3c] to-[#122952] py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold text-white mb-4">Our Financial Services</h1>
          <p className="text-white/70 text-xl max-w-2xl mx-auto">
            Comprehensive loan solutions designed to meet your personal and business needs, with fast approvals and competitive rates.
          </p>
        </div>
      </section>

      {/* Services */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {services.map((svc, idx) => (
            <div key={svc.id} className={`grid grid-cols-1 lg:grid-cols-2 gap-10 items-start ${idx % 2 === 1 ? "lg:flex-row-reverse" : ""}`}>
              <div className={idx % 2 === 1 ? "lg:order-2" : ""}>
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-4xl">{svc.icon}</span>
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${svc.badgeColor}`}>{svc.badge}</span>
                </div>
                <p className="text-[#d4a843] font-semibold text-sm mb-1 uppercase tracking-wide">{svc.subtitle}</p>
                <h2 className="text-4xl font-bold text-[#0a1628] mb-4">{svc.title}</h2>
                <p className="text-[#0a1628]/70 leading-relaxed mb-6">{svc.description}</p>
                <Link
                  href="/apply"
                  className="inline-flex items-center gap-2 px-8 py-3.5 bg-gradient-to-r from-[#d4a843] to-[#f0c255] text-[#0a1628] font-bold rounded-lg hover:shadow-lg transition-all"
                >
                  Apply for {svc.title}
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

              <div className={`grid grid-cols-1 sm:grid-cols-2 gap-4 ${idx % 2 === 1 ? "lg:order-1" : ""}`}>
                <div className="bg-[#f8f9fc] rounded-2xl p-6 border border-[#0a1628]/8">
                  <h4 className="font-bold text-[#0a1628] mb-3">Features</h4>
                  <ul className="space-y-2">
                    {svc.features.map((f) => (
                      <li key={f} className="flex items-start gap-2 text-sm text-[#0a1628]/70">
                        <CheckCircle className="w-4 h-4 text-[#d4a843] shrink-0 mt-0.5" />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="bg-[#0a1628] rounded-2xl p-6 text-white">
                  <h4 className="font-bold text-[#d4a843] mb-3">Requirements</h4>
                  <ul className="space-y-2">
                    {svc.requirements.map((r) => (
                      <li key={r} className="flex items-start gap-2 text-sm text-white/70">
                        <CheckCircle className="w-4 h-4 text-[#d4a843] shrink-0 mt-0.5" />
                        {r}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-[#f8f9fc] text-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-[#0a1628] mb-4">Not sure which product is right for you?</h2>
          <p className="text-[#0a1628]/60 mb-8">Speak to one of our financial advisors who will help you find the best solution.</p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link href="/apply" className="px-8 py-4 bg-[#0a1628] text-white font-bold rounded-lg hover:bg-[#122952] transition-all">
              Apply Now
            </Link>
            <Link href="/contact" className="px-8 py-4 border-2 border-[#0a1628] text-[#0a1628] font-bold rounded-lg hover:bg-[#0a1628] hover:text-white transition-all">
              Contact an Advisor
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
