import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useState } from "react";
import { CheckCircle, Loader2, Phone, Mail, MapPin, Clock, AlertCircle } from "lucide-react";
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
      <section className="bg-gradient-to-br from-[#0a1628] via-[#0d1f3c] to-[#122952] py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold text-white mb-4">Contact Us</h1>
          <p className="text-white/70 text-xl max-w-2xl mx-auto">
            Our team is here to help. Reach out and we'll get back to you within one business day.
          </p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div>
              <h2 className="text-3xl font-bold text-[#0a1628] mb-6">Get in Touch</h2>
              <p className="text-[#0a1628]/70 leading-relaxed mb-8">
                Whether you have a question about our loan products, need help with an application, or want to speak to one of our financial advisors — we're here for you.
              </p>

              <div className="space-y-5 mb-10">
                {[
                  { icon: Phone, title: "Phone", value: "+27 (0) 11 000 1234", sub: "Mon-Fri, 8am - 5pm" },
                  { icon: Mail, title: "Email", value: "info@unicornfinancial.com", sub: "We reply within 24 hours" },
                  { icon: MapPin, title: "Office", value: "123 Finance Street, Sandton, Johannesburg, 2196", sub: "Walk-ins welcome" },
                  { icon: Clock, title: "Business Hours", value: "Monday - Friday: 8:00 AM - 5:00 PM", sub: "Saturday: 9:00 AM - 1:00 PM" },
                ].map((item) => (
                  <div key={item.title} className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-[#d4a843]/10 flex items-center justify-center shrink-0">
                      <item.icon className="w-5 h-5 text-[#d4a843]" />
                    </div>
                    <div>
                      <div className="font-semibold text-[#0a1628]">{item.title}</div>
                      <div className="text-[#0a1628]/70 text-sm">{item.value}</div>
                      <div className="text-[#0a1628]/50 text-xs">{item.sub}</div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Map placeholder */}
              <div className="rounded-2xl overflow-hidden border border-[#0a1628]/8 bg-[#f8f9fc] h-48 flex items-center justify-center">
                <div className="text-center text-[#0a1628]/40">
                  <MapPin className="w-8 h-8 mx-auto mb-2" />
                  <p className="text-sm">123 Finance Street, Sandton</p>
                  <p className="text-xs">Johannesburg, South Africa</p>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-[#f8f9fc] rounded-2xl p-8 border border-[#0a1628]/8">
              <h3 className="text-2xl font-bold text-[#0a1628] mb-6">Send a Message</h3>

              {sent && (
                <div className="mb-6 p-4 rounded-lg bg-green-50 border border-green-200 flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-600 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-green-800 font-semibold">Message sent successfully!</p>
                    <p className="text-green-700 text-sm">We'll be in touch within 24 hours.</p>
                  </div>
                </div>
              )}

              {error && (
                <div className="mb-6 p-4 rounded-lg bg-red-50 border border-red-200 flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                  <p className="text-red-700 text-sm">Something went wrong. Please try again.</p>
                </div>
              )}

              <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                <div>
                  <label className="block text-sm font-semibold text-[#0a1628] mb-1.5">Your Name *</label>
                  <input
                    {...register("name")}
                    className="w-full px-4 py-3 rounded-lg border border-[#0a1628]/20 focus:outline-none focus:ring-2 focus:ring-[#d4a843] focus:border-transparent bg-white"
                    placeholder="Full name"
                  />
                  {errors.name && <p className="mt-1 text-sm text-red-600">{errors.name.message}</p>}
                </div>
                <div>
                  <label className="block text-sm font-semibold text-[#0a1628] mb-1.5">Email Address *</label>
                  <input
                    {...register("email")}
                    type="email"
                    className="w-full px-4 py-3 rounded-lg border border-[#0a1628]/20 focus:outline-none focus:ring-2 focus:ring-[#d4a843] focus:border-transparent bg-white"
                    placeholder="your@email.com"
                  />
                  {errors.email && <p className="mt-1 text-sm text-red-600">{errors.email.message}</p>}
                </div>
                <div>
                  <label className="block text-sm font-semibold text-[#0a1628] mb-1.5">Message *</label>
                  <textarea
                    {...register("message")}
                    rows={5}
                    className="w-full px-4 py-3 rounded-lg border border-[#0a1628]/20 focus:outline-none focus:ring-2 focus:ring-[#d4a843] focus:border-transparent bg-white resize-none"
                    placeholder="How can we help you?"
                  />
                  {errors.message && <p className="mt-1 text-sm text-red-600">{errors.message.message}</p>}
                </div>
                <button
                  type="submit"
                  disabled={isPending}
                  className="w-full flex items-center justify-center gap-2 px-6 py-3.5 bg-gradient-to-r from-[#d4a843] to-[#f0c255] text-[#0a1628] font-bold rounded-lg hover:shadow-lg transition-all disabled:opacity-70"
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
