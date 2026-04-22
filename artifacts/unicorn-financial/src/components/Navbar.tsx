import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X, Shield, LogIn, UserPlus, LogOut, User } from "lucide-react";
import { useAuth, useUserAuth } from "@/lib/auth";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Services" },
  { href: "/apply", label: "Apply Now" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [location] = useLocation();
  const { isAuthenticated: isAdminAuthenticated } = useAuth();
  const { isUserAuthenticated, user, clearUserAuth } = useUserAuth();

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#0a1628]/95 backdrop-blur-sm border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#d4a843] to-[#f0c255] flex items-center justify-center">
              <span className="text-[#0a1628] font-bold text-sm">U</span>
            </div>
            <span className="text-white font-bold text-lg leading-tight">
              Unicorn <span className="text-[#d4a843]">Financial</span>
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                  location === link.href
                    ? "text-[#d4a843] bg-white/10"
                    : "text-white/80 hover:text-white hover:bg-white/5"
                }`}
              >
                {link.label}
              </Link>
            ))}

            <div className="flex items-center gap-2 ml-2">
              {isAdminAuthenticated ? (
                <Link
                  href="/admin"
                  className="flex items-center gap-1.5 px-4 py-2 rounded-md bg-[#d4a843] text-[#0a1628] text-sm font-semibold hover:bg-[#f0c255] transition-colors"
                >
                  <Shield className="w-4 h-4" />
                  Dashboard
                </Link>
              ) : isUserAuthenticated ? (
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1.5 px-3 py-2 rounded-md bg-white/10 text-white text-sm">
                    <User className="w-4 h-4 text-[#d4a843]" />
                    <span className="max-w-28 truncate">{user?.name}</span>
                  </div>
                  <button
                    onClick={clearUserAuth}
                    className="flex items-center gap-1.5 px-3 py-2 rounded-md border border-white/20 text-white/70 text-sm font-medium hover:border-white/40 hover:text-white transition-colors"
                  >
                    <LogOut className="w-4 h-4" />
                    Sign Out
                  </button>
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <Link
                    href="/login"
                    className="flex items-center gap-1.5 px-4 py-2 rounded-md border border-white/20 text-white/80 text-sm font-medium hover:border-white/40 hover:text-white transition-colors"
                  >
                    <LogIn className="w-3.5 h-3.5" />
                    Sign In
                  </Link>
                  <Link
                    href="/signup"
                    className="flex items-center gap-1.5 px-4 py-2 rounded-md bg-[#d4a843] text-[#0a1628] text-sm font-semibold hover:bg-[#f0c255] transition-colors"
                  >
                    <UserPlus className="w-3.5 h-3.5" />
                    Register
                  </Link>
                </div>
              )}
            </div>
          </nav>

          <button
            onClick={() => setOpen(!open)}
            className="md:hidden text-white/80 hover:text-white p-2"
          >
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden bg-[#0a1628] border-t border-white/10 px-4 py-3 space-y-1">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className={`block px-4 py-2.5 rounded-md text-sm font-medium transition-colors ${
                location === link.href
                  ? "text-[#d4a843] bg-white/10"
                  : "text-white/80 hover:text-white hover:bg-white/5"
              }`}
            >
              {link.label}
            </Link>
          ))}

          <div className="pt-2 border-t border-white/10 space-y-1">
            {isAdminAuthenticated ? (
              <Link
                href="/admin"
                onClick={() => setOpen(false)}
                className="block px-4 py-2.5 rounded-md text-sm font-semibold text-[#0a1628] bg-[#d4a843] text-center"
              >
                Admin Dashboard
              </Link>
            ) : isUserAuthenticated ? (
              <>
                <div className="px-4 py-2 text-white/60 text-sm">Signed in as {user?.name}</div>
                <button
                  onClick={() => { clearUserAuth(); setOpen(false); }}
                  className="block w-full px-4 py-2.5 rounded-md text-sm font-medium text-white/70 border border-white/20 text-center"
                >
                  Sign Out
                </button>
              </>
            ) : (
              <>
                <Link
                  href="/login"
                  onClick={() => setOpen(false)}
                  className="block px-4 py-2.5 rounded-md text-sm font-medium text-white/70 border border-white/20 text-center"
                >
                  Sign In
                </Link>
                <Link
                  href="/signup"
                  onClick={() => setOpen(false)}
                  className="block px-4 py-2.5 rounded-md text-sm font-semibold text-[#0a1628] bg-[#d4a843] text-center"
                >
                  Create Account
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
