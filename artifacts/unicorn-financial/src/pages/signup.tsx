import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Link, useLocation } from "wouter";
import { Eye, EyeOff, Loader2, AlertCircle, UserPlus } from "lucide-react";
import { useUserAuth } from "@/lib/auth";

const schema = z.object({
  name: z.string().min(2, "Full name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  phone: z.string().min(7, "Phone number must be at least 7 digits"),
  password: z.string()
    .min(8, "Password must be at least 8 characters")
    .regex(/[A-Z]/, "Password must contain at least one uppercase letter")
    .regex(/[0-9]/, "Password must contain at least one number"),
  confirmPassword: z.string().min(1, "Please confirm your password"),
}).refine((d) => d.password === d.confirmPassword, {
  message: "Passwords do not match",
  path: ["confirmPassword"],
});

type FormData = z.infer<typeof schema>;

const BASE = import.meta.env.BASE_URL.replace(/\/$/, "");

export default function Signup() {
  const [, navigate] = useLocation();
  const { setUserAuth, isUserAuthenticated } = useUserAuth();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  if (isUserAuthenticated) {
    navigate("/");
    return null;
  }

  const { register, handleSubmit, formState: { errors } } = useForm<FormData>({ resolver: zodResolver(schema), mode: "onBlur" });

  const onSubmit = async (data: FormData) => {
    setError(null);
    setLoading(true);
    try {
      const res = await fetch(`${BASE}/api/auth/signup`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (!res.ok) {
        setError(json.error ?? "Registration failed. Please try again.");
        return;
      }
      setUserAuth(json.token, json.user);
      navigate("/");
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen pt-20 pb-12 bg-[#f8f9fc] flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-2xl p-8 border border-[#0a1628]/8 shadow-sm">
          <div className="text-center mb-8">
            <div className="w-14 h-14 rounded-full bg-[#0a1628]/5 flex items-center justify-center mx-auto mb-4">
              <UserPlus className="w-7 h-7 text-[#0a1628]" />
            </div>
            <h1 className="text-2xl font-bold text-[#0a1628]">Create Account</h1>
            <p className="text-[#0a1628]/60 text-sm mt-1">Join Unicorn Financial today</p>
          </div>

          {error && (
            <div className="mb-5 p-4 rounded-lg bg-red-50 border border-red-200 flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
              <p className="text-red-700 text-sm">{error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-[#0a1628] mb-1.5">Full Name</label>
              <input
                {...register("name")}
                type="text"
                autoComplete="name"
                className="w-full px-4 py-3 rounded-lg border border-[#0a1628]/20 focus:outline-none focus:ring-2 focus:ring-[#d4a843] focus:border-transparent"
                placeholder="Your full name"
              />
              {errors.name && <p className="mt-1 text-sm text-red-600">{errors.name.message}</p>}
            </div>

            <div>
              <label className="block text-sm font-semibold text-[#0a1628] mb-1.5">Email Address</label>
              <input
                {...register("email")}
                type="email"
                autoComplete="email"
                className="w-full px-4 py-3 rounded-lg border border-[#0a1628]/20 focus:outline-none focus:ring-2 focus:ring-[#d4a843] focus:border-transparent"
                placeholder="your@email.com"
              />
              {errors.email && <p className="mt-1 text-sm text-red-600">{errors.email.message}</p>}
            </div>

            <div>
              <label className="block text-sm font-semibold text-[#0a1628] mb-1.5">Phone Number</label>
              <input
                {...register("phone")}
                type="tel"
                autoComplete="tel"
                className="w-full px-4 py-3 rounded-lg border border-[#0a1628]/20 focus:outline-none focus:ring-2 focus:ring-[#d4a843] focus:border-transparent"
                placeholder="+27 82 000 0000"
              />
              {errors.phone && <p className="mt-1 text-sm text-red-600">{errors.phone.message}</p>}
            </div>

            <div>
              <label className="block text-sm font-semibold text-[#0a1628] mb-1.5">Password</label>
              <div className="relative">
                <input
                  {...register("password")}
                  type={showPassword ? "text" : "password"}
                  autoComplete="new-password"
                  className="w-full px-4 py-3 pr-12 rounded-lg border border-[#0a1628]/20 focus:outline-none focus:ring-2 focus:ring-[#d4a843] focus:border-transparent"
                  placeholder="Min. 8 characters with uppercase & number"
                />
                <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-[#0a1628]/40 hover:text-[#0a1628]/70">
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
              {errors.password && <p className="mt-1 text-sm text-red-600">{errors.password.message}</p>}
            </div>

            <div>
              <label className="block text-sm font-semibold text-[#0a1628] mb-1.5">Confirm Password</label>
              <div className="relative">
                <input
                  {...register("confirmPassword")}
                  type={showConfirm ? "text" : "password"}
                  autoComplete="new-password"
                  className="w-full px-4 py-3 pr-12 rounded-lg border border-[#0a1628]/20 focus:outline-none focus:ring-2 focus:ring-[#d4a843] focus:border-transparent"
                  placeholder="Repeat your password"
                />
                <button type="button" onClick={() => setShowConfirm(!showConfirm)} className="absolute right-3 top-1/2 -translate-y-1/2 text-[#0a1628]/40 hover:text-[#0a1628]/70">
                  {showConfirm ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
              {errors.confirmPassword && <p className="mt-1 text-sm text-red-600">{errors.confirmPassword.message}</p>}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 px-6 py-3.5 bg-gradient-to-r from-[#d4a843] to-[#f0c255] text-[#0a1628] font-bold rounded-lg hover:shadow-md hover:shadow-[#d4a843]/20 transition-all disabled:opacity-70 disabled:cursor-not-allowed mt-2"
            >
              {loading ? <><Loader2 className="w-5 h-5 animate-spin" /> Creating Account...</> : "Create Account"}
            </button>
          </form>

          <p className="text-center text-sm text-[#0a1628]/60 mt-6">
            Already have an account?{" "}
            <Link href="/login" className="text-[#d4a843] font-semibold hover:underline">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
