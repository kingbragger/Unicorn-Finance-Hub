import { Link } from "wouter";
import { Phone, Mail, MapPin, Facebook, Twitter, Linkedin, Instagram } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-[#060e1c] border-t border-white/10 text-white/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-10">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#d4a843] to-[#f0c255] flex items-center justify-center">
                <span className="text-[#0a1628] font-bold text-sm">U</span>
              </div>
              <span className="text-white font-bold text-lg">
                Unicorn <span className="text-[#d4a843]">Financial</span>
              </span>
            </div>
            <p className="text-sm leading-relaxed mb-4">
              Fast and reliable financial solutions for individuals and businesses. Your trusted partner for personal and business loans.
            </p>
            <div className="flex gap-3">
              {[Facebook, Twitter, Linkedin, Instagram].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-8 h-8 rounded-full bg-white/5 hover:bg-[#d4a843]/20 hover:text-[#d4a843] flex items-center justify-center transition-colors"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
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

          <div>
            <h4 className="text-white font-semibold mb-4">Services</h4>
            <ul className="space-y-2 text-sm">
              {["Personal Loans", "Business Loans", "Credit Assistance", "Debt Consolidation", "Emergency Loans"].map((s) => (
                <li key={s}>
                  <Link href="/services" className="hover:text-[#d4a843] transition-colors">
                    {s}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Contact Us</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 mt-0.5 text-[#d4a843] shrink-0" />
                <span>+27 (0) 11 000 1234</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 mt-0.5 text-[#d4a843] shrink-0" />
                <span>info@unicornfinancial.com</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 mt-0.5 text-[#d4a843] shrink-0" />
                <span>123 Finance Street, Sandton, Johannesburg, 2196</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row justify-between items-center gap-3 text-sm">
          <p>© {new Date().getFullYear()} Unicorn Financial Services. All rights reserved.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-[#d4a843] transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-[#d4a843] transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-[#d4a843] transition-colors">POPIA</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
