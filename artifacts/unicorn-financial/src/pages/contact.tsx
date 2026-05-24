import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useState } from "react";
import { CheckCircle, Loader2, MessageCircle, Mail, Clock, AlertCircle } from "lucide-react";
import { useSubmitContact } from "@workspace/api-client-react";

const schema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

type FormData = z.infer<typeof schema>;

export default function Contact() {
  const [sent, setSent] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormData>({ resolver: zodResolver(schema), mode: "onBlur" });

  const { mutate: submitContact, isPending, error } = useSubmitContact({
    mutation: {
      onSuccess: () => {
        setSent(true);
        reset();
      },
    },
  });

  const onSubmit = (data: FormData) => {
    submitContact({ data });
  };

  return (
    <div className="min-h-screen pt-16">
      {/* Hero */}
      <section className="bg-gradient-to-br from-[#0a1628] via-[#0d1f3c] to-[#122952] py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-[#d4a843] font-semibold text-sm uppercase tracking-wider mb-4">Reach out</p>
          <h1 className="text-5xl font-bold text-white mb-5">Contact Us</h1>
          <p className="text-white/70 text-xl max-w-2xl mx-auto leading-relaxed">
            Have a question? Send us a message and we will get back to you.
          </p>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Contact Info */}
            <div>
              <h2 className="text-3xl font-bold text-[#0a1628] mb-4">Get in Touch</h2>
              <p className="text-[#0a1628]/70 leading-relaxed mb-10">
                Whether you have a question about our loan products, need help with an application, or just want to know more, we are here to help.
              </p>

              <div className="space-y-6 mb-10">
                {[
                  { icon: MessageCircle, title: "WhatsApp", value: "076 252 7259", sub: "Chat with us on WhatsApp", href: "https://wa.me/27762527259" },
                  { icon: Mail, title: "Email", value: "Coming soon", sub: "We will share this before launch" },
                  { icon: Clock, title: "Operating Hours", value: "09:00 to 17:00, Mon to Sat", sub: "Closed on public holidays" },
                ].map((item) => (
                  <div key={item.title} className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-[#d4a843]/10 flex items-center justify-center shrink-0">
                      <item.icon className="w-5 h-5 text-[#d4a843]" />
                    </div>
                    <div>
                      <div className="font-semibold text-[#0a1628]">{item.title}</div>
                      {item.href ? (
                        <a href={item.href} target="_blank" rel="noopener noreferrer" className="text-[#5b21b6] text-sm font-medium hover:underline">{item.value}</a>
                      ) : (
                        <div className="text-[#0a1628]/50 text-sm italic">{item.value}</div>
                      )}
                      <div className="text-[#0a1628]/40 text-xs mt-0.5">{item.sub}</div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="bg-[#f8f9fc] rounded-2xl p-6 border border-[#0a1628]/8">
                <h4 className="font-bold text-[#0a1628] mb-3">Complaints Procedure</h4>
                <p className="text-[#0a1628]/60 text-sm leading-relaxed mb-3">
                  Not happy? Let us fix it. Contact us directly and we aim to respond within 5 to 10 working days.
                </p>
                <p className="text-[#0a1628]/60 text-sm leading-relaxed">
                  If unresolved, you may escalate to the National Credit Regulator or the National Consumer Tribunal.
                </p>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-[#f8f9fc] rounded-2xl p-8 border border-[#0a1628]/8">
              <h3 className="text-2xl font-bold text-[#0a1628] mb-6">Send a Message</h3>

              {sent && (
                <div className="mb-6 p-4 rounded-xl bg-green-50 border border-green-200 flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-600 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-green-800 font-semibold">Message sent successfully!</p>
                    <p className="text-green-700 text-sm">We will be in touch as soon as possible.</p>
                  </div>
                </div>
              )}

              {error && (
                <div className="mb-6 p-4 rounded-xl bg-red-50 border border-red-200 flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                  <p className="text-red-700 text-sm">Something went wrong. Please try again.</p>
                </div>
              )}

              <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                <div>
                  <label className="block text-sm font-semibold text-[#0a1628] mb-1.5">Your Name</label>
                  <input
                    {...register("name")}
                    className="w-full px-4 py-3 rounded-xl border border-[#0a1628]/20 focus:outline-none focus:ring-2 focus:ring-[#d4a843] focus:border-transparent bg-white"
                    placeholder="Full name"
                  />
                  {errors.name && <p className="mt-1 text-sm text-red-600">{errors.name.message}</p>}
                </div>
                <div>
                  <label className="block text-sm font-semibold text-[#0a1628] mb-1.5">Email Address</label>
                  <input
                    {...register("email")}
                    type="email"
                    className="w-full px-4 py-3 rounded-xl border border-[#0a1628]/20 focus:outline-none focus:ring-2 focus:ring-[#d4a843] focus:border-transparent bg-white"
                    placeholder="your@email.com"
                  />
                  {errors.email && <p className="mt-1 text-sm text-red-600">{errors.email.message}</p>}
                </div>
                <div>
                  <label className="block text-sm font-semibold text-[#0a1628] mb-1.5">Message</label>
                  <textarea
                    {...register("message")}
                    rows={5}
                    className="w-full px-4 py-3 rounded-xl border border-[#0a1628]/20 focus:outline-none focus:ring-2 focus:ring-[#d4a843] focus:border-transparent bg-white resize-none"
                    placeholder="How can we help you?"
                  />
                  {errors.message && <p className="mt-1 text-sm text-red-600">{errors.message.message}</p>}
                </div>
                <button
                  type="submit"
                  disabled={isPending}
                  className="w-full flex items-center justify-center gap-2 px-6 py-3.5 bg-gradient-to-r from-[#d4a843] to-[#f0c255] text-[#0a1628] font-bold rounded-xl hover:shadow-lg transition-all disabled:opacity-70"
                >
                  {isPending ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      Sending...
                    </>
                  ) : (
                    "Send Message"
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
