import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { CheckCircle, Loader2, AlertCircle } from "lucide-react";
import { useCreateApplication } from "@workspace/api-client-react";

const schema = z.object({
  fullName: z.string().min(2, "Full name must be at least 2 characters"),
  idNumber: z.string().min(3, "ID number is required"),
  phone: z.string().min(7, "Phone number must be at least 7 digits"),
  email: z.string().email("Please enter a valid email address"),
  employmentStatus: z.enum(["employed", "self-employed", "unemployed", "student", "retired"], {
    required_error: "Please select your employment status",
  }),
  monthlyIncome: z.coerce.number().min(0, "Monthly income must be 0 or more"),
  loanAmount: z.coerce.number().min(100, "Loan amount must be at least R100"),
  loanPurpose: z.string().min(5, "Please describe the purpose of your loan (min 5 characters)"),
});

type FormData = z.infer<typeof schema>;

const steps = ["Personal Details", "Financial Info", "Loan Details"];

export default function Apply() {
  const [step, setStep] = useState(0);
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    trigger,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    mode: "onBlur",
  });

  const { mutate: createApplication, isPending, error } = useCreateApplication({
    mutation: {
      onSuccess: () => {
        setSubmitted(true);
      },
    },
  });

  const onSubmit = (data: FormData) => {
    createApplication({ data });
  };

  const handleNextStep = async () => {
    const stepFields: (keyof FormData)[][] = [
      ["fullName", "idNumber", "phone", "email"],
      ["employmentStatus", "monthlyIncome"],
      ["loanAmount", "loanPurpose"],
    ];
    const valid = await trigger(stepFields[step]);
    if (valid) setStep((s) => s + 1);
  };

  if (submitted) {
    return (
      <div className="min-h-screen pt-16 bg-[#f8f9fc] flex items-center justify-center">
        <div className="max-w-md w-full mx-4 bg-white rounded-2xl p-10 border border-[#0a1628]/8 shadow-xl text-center">
          <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-10 h-10 text-green-600" />
          </div>
          <h2 className="text-3xl font-bold text-[#0a1628] mb-3">Application Submitted!</h2>
          <p className="text-[#0a1628]/60 mb-2 leading-relaxed">
            Thank you for applying. Our team will review your application and contact you within 24 hours.
          </p>
          <p className="text-[#0a1628]/50 text-sm mb-8">Please check your email for a confirmation message.</p>
          <button
            onClick={() => { setSubmitted(false); setStep(0); }}
            className="px-8 py-3 bg-[#0a1628] text-white rounded-lg font-medium hover:bg-[#122952] transition-colors"
          >
            Submit Another Application
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-16 bg-[#f8f9fc]">
      {/* Header */}
      <section className="bg-gradient-to-br from-[#0a1628] via-[#0d1f3c] to-[#122952] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-bold text-white mb-3">Loan Application</h1>
          <p className="text-white/70 max-w-xl mx-auto">
            Complete your application in minutes. Fast, secure, and transparent.
          </p>
        </div>
      </section>

      <div className="max-w-2xl mx-auto px-4 py-12">
        {/* Progress Steps */}
        <div className="flex items-center justify-between mb-10">
          {steps.map((s, i) => (
            <div key={s} className="flex items-center flex-1">
              <div className={`flex items-center justify-center w-8 h-8 rounded-full text-sm font-bold transition-all ${
                i <= step ? "bg-[#d4a843] text-[#0a1628]" : "bg-[#0a1628]/10 text-[#0a1628]/40"
              }`}>
                {i < step ? <CheckCircle className="w-5 h-5" /> : i + 1}
              </div>
              <div className="flex-1 mx-2">
                <div className={`text-xs font-medium hidden sm:block ${i <= step ? "text-[#d4a843]" : "text-[#0a1628]/40"}`}>
                  {s}
                </div>
                {i < steps.length - 1 && (
                  <div className={`h-0.5 mt-1 transition-all ${i < step ? "bg-[#d4a843]" : "bg-[#0a1628]/10"}`} />
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-2xl p-8 border border-[#0a1628]/8 shadow-sm">
          <h2 className="text-2xl font-bold text-[#0a1628] mb-6">{steps[step]}</h2>

          {error && (
            <div className="mb-6 p-4 rounded-lg bg-red-50 border border-red-200 flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
              <p className="text-red-700 text-sm">
                {(error as { data?: { error?: string } }).data?.error ?? "Something went wrong. Please try again."}
              </p>
            </div>
          )}

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            {step === 0 && (
              <>
                <div>
                  <label className="block text-sm font-semibold text-[#0a1628] mb-1.5">Full Name *</label>
                  <input
                    {...register("fullName")}
                    className="w-full px-4 py-3 rounded-lg border border-[#0a1628]/20 focus:outline-none focus:ring-2 focus:ring-[#d4a843] focus:border-transparent"
                    placeholder="Enter your full name"
                  />
                  {errors.fullName && <p className="mt-1 text-sm text-red-600">{errors.fullName.message}</p>}
                </div>
                <div>
                  <label className="block text-sm font-semibold text-[#0a1628] mb-1.5">ID Number *</label>
                  <input
                    {...register("idNumber")}
                    className="w-full px-4 py-3 rounded-lg border border-[#0a1628]/20 focus:outline-none focus:ring-2 focus:ring-[#d4a843] focus:border-transparent"
                    placeholder="South African ID number"
                  />
                  {errors.idNumber && <p className="mt-1 text-sm text-red-600">{errors.idNumber.message}</p>}
                </div>
                <div>
                  <label className="block text-sm font-semibold text-[#0a1628] mb-1.5">Phone Number *</label>
                  <input
                    {...register("phone")}
                    type="tel"
                    className="w-full px-4 py-3 rounded-lg border border-[#0a1628]/20 focus:outline-none focus:ring-2 focus:ring-[#d4a843] focus:border-transparent"
                    placeholder="+27 82 000 0000"
                  />
                  {errors.phone && <p className="mt-1 text-sm text-red-600">{errors.phone.message}</p>}
                </div>
                <div>
                  <label className="block text-sm font-semibold text-[#0a1628] mb-1.5">Email Address *</label>
                  <input
                    {...register("email")}
                    type="email"
                    className="w-full px-4 py-3 rounded-lg border border-[#0a1628]/20 focus:outline-none focus:ring-2 focus:ring-[#d4a843] focus:border-transparent"
                    placeholder="your@email.com"
                  />
                  {errors.email && <p className="mt-1 text-sm text-red-600">{errors.email.message}</p>}
                </div>
              </>
            )}

            {step === 1 && (
              <>
                <div>
                  <label className="block text-sm font-semibold text-[#0a1628] mb-1.5">Employment Status *</label>
                  <select
                    {...register("employmentStatus")}
                    className="w-full px-4 py-3 rounded-lg border border-[#0a1628]/20 focus:outline-none focus:ring-2 focus:ring-[#d4a843] focus:border-transparent bg-white"
                  >
                    <option value="">Select employment status</option>
                    <option value="employed">Employed (Full-time / Part-time)</option>
                    <option value="self-employed">Self-Employed</option>
                    <option value="unemployed">Unemployed</option>
                    <option value="student">Student</option>
                    <option value="retired">Retired</option>
                  </select>
                  {errors.employmentStatus && <p className="mt-1 text-sm text-red-600">{errors.employmentStatus.message}</p>}
                </div>
                <div>
                  <label className="block text-sm font-semibold text-[#0a1628] mb-1.5">Monthly Income (R) *</label>
                  <input
                    {...register("monthlyIncome")}
                    type="number"
                    min="0"
                    className="w-full px-4 py-3 rounded-lg border border-[#0a1628]/20 focus:outline-none focus:ring-2 focus:ring-[#d4a843] focus:border-transparent"
                    placeholder="0"
                  />
                  {errors.monthlyIncome && <p className="mt-1 text-sm text-red-600">{errors.monthlyIncome.message}</p>}
                </div>
              </>
            )}

            {step === 2 && (
              <>
                <div>
                  <label className="block text-sm font-semibold text-[#0a1628] mb-1.5">Loan Amount (R) *</label>
                  <input
                    {...register("loanAmount")}
                    type="number"
                    min="100"
                    className="w-full px-4 py-3 rounded-lg border border-[#0a1628]/20 focus:outline-none focus:ring-2 focus:ring-[#d4a843] focus:border-transparent"
                    placeholder="Minimum R100"
                  />
                  {errors.loanAmount && <p className="mt-1 text-sm text-red-600">{errors.loanAmount.message}</p>}
                  <p className="mt-1 text-xs text-[#0a1628]/50">Personal loans: up to R500,000 | Business loans: up to R5,000,000</p>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-[#0a1628] mb-1.5">Loan Purpose *</label>
                  <textarea
                    {...register("loanPurpose")}
                    rows={4}
                    className="w-full px-4 py-3 rounded-lg border border-[#0a1628]/20 focus:outline-none focus:ring-2 focus:ring-[#d4a843] focus:border-transparent resize-none"
                    placeholder="Please describe what you will use the loan for..."
                  />
                  {errors.loanPurpose && <p className="mt-1 text-sm text-red-600">{errors.loanPurpose.message}</p>}
                </div>
              </>
            )}

            <div className="flex gap-3 pt-4">
              {step > 0 && (
                <button
                  type="button"
                  onClick={() => setStep((s) => s - 1)}
                  className="flex-1 px-6 py-3 border border-[#0a1628]/20 text-[#0a1628] rounded-lg font-medium hover:bg-[#0a1628]/5 transition-colors"
                >
                  Back
                </button>
              )}
              {step < steps.length - 1 ? (
                <button
                  type="button"
                  onClick={handleNextStep}
                  className="flex-1 px-6 py-3 bg-gradient-to-r from-[#d4a843] to-[#f0c255] text-[#0a1628] rounded-lg font-bold hover:shadow-lg transition-all"
                >
                  Continue
                </button>
              ) : (
                <button
                  type="submit"
                  disabled={isPending}
                  className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-[#d4a843] to-[#f0c255] text-[#0a1628] rounded-lg font-bold hover:shadow-lg transition-all disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {isPending ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      Submitting...
                    </>
                  ) : (
                    "Submit Application"
                  )}
                </button>
              )}
            </div>
          </form>
        </div>

        <div className="mt-6 p-4 bg-[#0a1628]/5 rounded-xl flex items-start gap-3">
          <CheckCircle className="w-5 h-5 text-[#d4a843] shrink-0 mt-0.5" />
          <p className="text-sm text-[#0a1628]/70">
            Your information is encrypted and secure. We never share your details with unauthorized third parties. We are NCR registered and comply with POPIA.
          </p>
        </div>
      </div>
    </div>
  );
}
