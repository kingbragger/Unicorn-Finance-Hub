import { Link } from "wouter";
import { MessageCircle, Mail, Clock } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-[#060e1c] border-t border-white/10 text-white/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">

          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="mb-5">
              <img src="/logo.jpg" alt="Unicorn Financial Services" className="h-20 w-auto rounded-xl bg-white p-1.5 object-contain" />
            </div>
            <p className="text-sm leading-relaxed mb-3">
              Start Small. Growing With You.
            </p>
            <p className="text-xs text-white/40">Company Reg: 2024/083523/07</p>
            <p className="text-xs text-white/40 mt-1">NCR Registration Number: Pending</p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2.5 text-sm">
              {[
                { href: "/", label: "Home" },
                { href: "/about", label: "About Us" },
                { href: "/services", label: "Services" },
                { href: "/apply", label: "Apply Now" },
                { href: "/contact", label: "Contact" },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="hover:text-[#d4a843] transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-white font-semibold mb-4">Legal</h4>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: "Privacy Policy" },
                { label: "Terms of Service" },
                { label: "POPIA" },
                { label: "Complaints Procedure" },
              ].map((item) => (
                <li key={item.label}>
                  <a href="#" className="hover:text-[#d4a843] transition-colors">{item.label}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold mb-4">Contact</h4>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <MessageCircle className="w-4 h-4 mt-0.5 text-[#d4a843] shrink-0" />
                <div>
                  <div className="text-white/50 text-xs mb-0.5">WhatsApp</div>
                  <a href="https://wa.me/27762527259" target="_blank" rel="noopener noreferrer" className="text-white/70 hover:text-[#d4a843] transition-colors">076 252 7259</a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-4 h-4 mt-0.5 text-[#d4a843] shrink-0" />
                <div>
                  <div className="text-white/50 text-xs mb-0.5">Email</div>
                  <span className="text-white/50 italic">Coming soon</span>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="w-4 h-4 mt-0.5 text-[#d4a843] shrink-0" />
                <div>
                  <div className="text-white/50 text-xs mb-0.5">Operating hours</div>
                  <span className="text-white/70">09:00 to 17:00, Mon to Sat</span>
                  <div className="text-white/40 text-xs mt-0.5">Closed on public holidays</div>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Compliance notices */}
        <div className="border-t border-white/10 pt-8 mb-6">
          <div className="bg-white/3 rounded-2xl p-6 space-y-3 text-xs text-white/40 leading-relaxed">
            <p className="font-semibold text-white/60 text-sm mb-2">Privacy Policy</p>
            <p>Your information is handled with care. We collect your information to process your application, verify your details, and meet legal requirements. We may share information with credit bureaus and payment processors. We do not sell your personal data.</p>

            <p className="font-semibold text-white/60 text-sm mt-4 mb-2">Complaints Procedure</p>
            <p>Not happy? Let us fix it. Step 1: Contact us directly. We aim to respond within 5 to 10 working days. Step 2: If unresolved, you may escalate to the National Credit Regulator or the National Consumer Tribunal.</p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row justify-between items-center gap-3 text-xs text-white/40">
          <p>© {new Date().getFullYear()} Unicorn Financial Services. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <p>NCR Registration Number: Pending | POPIA Compliant</p>
            <Link href="/admin/login" className="text-white/20 hover:text-white/50 transition-colors">Staff Login</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
