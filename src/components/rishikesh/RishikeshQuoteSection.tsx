"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { motion } from "framer-motion";
import * as ga from "@/lib/ga";
import { REFERRAL_OPTIONS, getAttributionSummary } from "@/lib/attribution";

const rishikeshQuoteSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  website: z.string().optional(),
  service: z.string().min(1, "Please select a service"),
  referralSource: z.string().optional(),
  message: z.string().min(10, "Please describe your project or issue (at least 10 characters)"),
});

type RishikeshQuoteFormValues = z.infer<typeof rishikeshQuoteSchema>;

export default function RishikeshQuoteSection() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");
  const [hasStartedForm, setHasStartedForm] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<RishikeshQuoteFormValues>({
    resolver: zodResolver(rishikeshQuoteSchema),
    defaultValues: {
      service: "WordPress Website Development",
    },
  });

  const handleFormFocus = () => {
    if (!hasStartedForm) {
      ga.event({ action: "form_start", category: "conversion", label: "Rishikesh Quote Form" });
      setHasStartedForm(true);
    }
  };

  const onSubmit = async (data: RishikeshQuoteFormValues) => {
    setIsSubmitting(true);
    setSubmitStatus("idle");
    ga.event({ action: "form_submit_attempt", category: "conversion", label: "Rishikesh Quote Form" });

    try {
      const payload = {
        name: data.name,
        email: data.email,
        website: data.website || undefined,
        budget: `Rishikesh/Remote Inquiry: ${data.service}`,
        referralSource: data.referralSource || undefined,
        attribution: getAttributionSummary(),
        message: `Source Page: Rishikesh (Remote Worldwide)\nService Needed: ${data.service}\nWebsite: ${data.website || "Not provided"}\n\nProject Details:\n${data.message}`,
        type: "rishikesh_inquiry",
      };

      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!response.ok) throw new Error("Failed to send inquiry");

      ga.event({ action: "generate_lead", category: "conversion", label: "Rishikesh Quote Form Success" });
      setSubmitStatus("success");
      reset();
    } catch (error) {
      console.error("Rishikesh quote form error:", error);
      ga.event({ action: "form_error", category: "conversion", label: "Rishikesh Quote Form Error" });
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  const whatsappMessage = encodeURIComponent(
    "Hi Naveen, I found your Rishikesh / remote WordPress developer page (naveengaur.com/wordpress-developer/rishikesh) and would like to discuss a project."
  );
  const whatsappUrl = `https://wa.me/919920899845?text=${whatsappMessage}`;

  return (
    <section id="rishikesh-quote" className="py-24 px-6 md:px-10 bg-[#0A0A0A] border-t border-white/[0.06]">
      <div className="max-w-[1100px] hd:max-w-[1280px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="text-center mb-14"
        >
          <span className="block text-[11px] font-medium tracking-[0.14em] uppercase text-[#C4A35A] mb-3">
            Get a Free Quote — Rishikesh &amp; Worldwide
          </span>
          <h2 className="font-serif font-bold text-[clamp(30px,4.2vw,44px)] tracking-[-0.01em] leading-[1.1] text-white mb-4 max-w-[700px] mx-auto">
            Let&apos;s build a fast, reliable WordPress site — wherever you are based.
          </h2>
          <p className="text-[16.5px] text-white/70 max-w-[620px] mx-auto leading-[1.65] font-light mb-8">
            Based in Rishikesh, India and collaborating remotely with clients across the USA, UK, Europe, and worldwide. Direct senior-engineer communication and transparent milestones.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => ga.event({ action: "click", category: "conversion", label: "Rishikesh WhatsApp" })}
              className="group relative overflow-hidden inline-flex items-center justify-center gap-2.5 border border-[#C4A35A] text-[#C4A35A] bg-[#C4A35A]/[0.08] px-7 py-3.5 rounded-md text-[15px] font-medium tracking-[0.03em] hover:bg-[#C4A35A] hover:text-[#0D0D0D] transition-all duration-300 shadow-md shadow-[#C4A35A]/5"
            >
              <span className="relative z-10 flex items-center gap-2">
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
                </svg>
                Message on WhatsApp
              </span>
            </a>

            <a
              href="https://cal.com/naveen-gaur/15min"
              target="_blank"
              rel="noopener noreferrer"
              data-cal-link="naveen-gaur/15min"
              data-cal-config='{"layout":"month_view","theme":"dark"}'
              onClick={() => ga.event({ action: "click", category: "conversion", label: "Rishikesh Book a Call" })}
              className="inline-flex items-center justify-center gap-2 border border-white/20 text-white bg-white/[0.05] px-7 py-3.5 rounded-md text-[15px] font-medium tracking-[0.03em] hover:bg-white/10 hover:border-white/40 transition-all duration-300"
            >
              <svg className="w-5 h-5 text-[#C4A35A]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              <span>Book a 15-Min Call</span>
            </a>
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-[60fr_40fr] gap-10 items-stretch">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="bg-[#171717] p-8 sm:p-10 rounded-xl border border-white/[0.12] shadow-2xl relative overflow-hidden"
          >
            <div className="flex items-center justify-between mb-8 pb-4 border-b border-white/[0.08]">
              <h3 className="text-[20px] font-semibold text-white">Request a Free Quote</h3>
              <span className="text-[12px] uppercase tracking-wider text-[#C4A35A] font-medium bg-[#C4A35A]/10 px-3 py-1 rounded-full border border-[#C4A35A]/20">
                Rishikesh · Remote Global
              </span>
            </div>

            {submitStatus === "success" ? (
              <div className="bg-[#C4A35A]/10 border border-[#C4A35A]/30 rounded-lg p-8 text-center my-6">
                <div className="text-[#C4A35A] mb-3">
                  <svg className="w-10 h-10 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div className="text-[18px] font-semibold text-white mb-2">Quote request received!</div>
                <div className="text-[15px] text-white/70">
                  I&apos;ll review your site and project goals and get back to you within 24 hours.
                </div>
                <button
                  onClick={() => setSubmitStatus("idle")}
                  className="mt-6 text-[14px] text-[#C4A35A] hover:text-[#d4b46a] underline font-medium"
                >
                  Send another inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} onFocus={handleFormFocus} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="rk-name" className="block text-[13px] font-medium text-white/90 mb-2 uppercase tracking-wide">
                      Name <span className="text-[#C4A35A]">*</span>
                    </label>
                    <input
                      id="rk-name"
                      type="text"
                      {...register("name")}
                      className="w-full bg-[#222222] border border-white/[0.18] hover:border-white/30 rounded-lg px-4 py-3 text-[15px] text-white placeholder:text-white/40 focus:outline-none focus:border-[#C4A35A] focus:ring-2 focus:ring-[#C4A35A]/20 transition-all duration-200"
                      placeholder="Your name"
                    />
                    {errors.name && (
                      <p className="text-[#ff6b6b] text-[12.5px] mt-1.5 font-medium">{errors.name.message}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="rk-email" className="block text-[13px] font-medium text-white/90 mb-2 uppercase tracking-wide">
                      Email <span className="text-[#C4A35A]">*</span>
                    </label>
                    <input
                      id="rk-email"
                      type="email"
                      {...register("email")}
                      className="w-full bg-[#222222] border border-white/[0.18] hover:border-white/30 rounded-lg px-4 py-3 text-[15px] text-white placeholder:text-white/40 focus:outline-none focus:border-[#C4A35A] focus:ring-2 focus:ring-[#C4A35A]/20 transition-all duration-200"
                      placeholder="you@company.com"
                    />
                    {errors.email && (
                      <p className="text-[#ff6b6b] text-[12.5px] mt-1.5 font-medium">{errors.email.message}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="rk-website" className="block text-[13px] font-medium text-white/90 mb-2 uppercase tracking-wide">
                      Website URL
                    </label>
                    <input
                      id="rk-website"
                      type="text"
                      {...register("website")}
                      className="w-full bg-[#222222] border border-white/[0.18] hover:border-white/30 rounded-lg px-4 py-3 text-[15px] text-white placeholder:text-white/40 focus:outline-none focus:border-[#C4A35A] focus:ring-2 focus:ring-[#C4A35A]/20 transition-all duration-200"
                      placeholder="https://yourwebsite.com"
                    />
                  </div>

                  <div>
                    <label htmlFor="rk-service" className="block text-[13px] font-medium text-white/90 mb-2 uppercase tracking-wide">
                      Service Needed <span className="text-[#C4A35A]">*</span>
                    </label>
                    <select
                      id="rk-service"
                      {...register("service")}
                      className="w-full bg-[#222222] border border-white/[0.18] hover:border-white/30 rounded-lg px-4 py-3 text-[15px] text-white focus:outline-none focus:border-[#C4A35A] focus:ring-2 focus:ring-[#C4A35A]/20 transition-all duration-200"
                    >
                      <option value="WordPress Website Development">WordPress Website Development</option>
                      <option value="WordPress Website Redesign">WordPress Website Redesign</option>
                      <option value="WooCommerce Store & Checkout">WooCommerce Store &amp; Checkout</option>
                      <option value="Speed & Core Web Vitals Optimization">Speed &amp; Core Web Vitals Optimization</option>
                      <option value="Technical SEO & Local SEO">Technical SEO, AEO &amp; Local SEO</option>
                      <option value="Ongoing Maintenance Retainer">Ongoing Maintenance Retainer</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="rk-referral" className="block text-[13px] font-medium text-white/90 mb-2 uppercase tracking-wide">
                    How Did You Hear About Me? <span className="text-white/40 normal-case font-normal">(Optional)</span>
                  </label>
                  <select
                    id="rk-referral"
                    {...register("referralSource")}
                    className="w-full bg-[#222222] border border-white/[0.18] hover:border-white/30 rounded-lg px-4 py-3 text-[15px] text-white focus:outline-none focus:border-[#C4A35A] focus:ring-2 focus:ring-[#C4A35A]/20 transition-all duration-200"
                  >
                    <option value="">Select an option (optional)</option>
                    {REFERRAL_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="rk-message" className="block text-[13px] font-medium text-white/90 mb-2 uppercase tracking-wide">
                    Project Details &amp; Goals <span className="text-[#C4A35A]">*</span>
                  </label>
                  <textarea
                    id="rk-message"
                    {...register("message")}
                    rows={4}
                    className="w-full bg-[#222222] border border-white/[0.18] hover:border-white/30 rounded-lg px-4 py-3 text-[15px] text-white placeholder:text-white/40 focus:outline-none focus:border-[#C4A35A] focus:ring-2 focus:ring-[#C4A35A]/20 transition-all duration-200 resize-none"
                    placeholder="Tell me about your business, what you want to build or fix, and your timezone..."
                  />
                  {errors.message && (
                    <p className="text-[#ff6b6b] text-[12.5px] mt-1.5 font-medium">{errors.message.message}</p>
                  )}
                </div>

                {submitStatus === "error" && (
                  <p className="text-[#ff6b6b] text-[14px] font-medium">
                    Failed to send inquiry. Please try again or message directly on WhatsApp.
                  </p>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="group relative overflow-hidden w-full bg-[#C4A35A] text-[#0D0D0D] px-6 py-3.5 rounded-md text-[16px] font-semibold hover:bg-[#d4b46a] transition-all duration-300 shadow-lg shadow-[#C4A35A]/10 disabled:opacity-70 disabled:cursor-not-allowed mt-2 cursor-pointer"
                >
                  <span className="relative z-10">{isSubmitting ? "Sending..." : "Get a Free Quote"}</span>
                </button>
              </form>
            )}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="bg-[#171717] p-8 sm:p-10 rounded-xl border border-white/[0.12] flex flex-col justify-between"
          >
            <div>
              <h3 className="text-[20px] font-semibold text-white mb-6 pb-4 border-b border-white/[0.08]">
                Direct Contacts
              </h3>

              <div className="space-y-6">
                <div className="bg-[#222222] p-4 rounded-lg border border-white/[0.08]">
                  <div className="text-[12px] tracking-[0.08em] uppercase text-[#C4A35A] mb-1 font-medium">Base &amp; Coverage</div>
                  <div className="text-[15px] text-white font-medium">
                    Rishikesh, Uttarakhand · Remote Worldwide
                  </div>
                </div>

                <div className="bg-[#222222] p-4 rounded-lg border border-white/[0.08]">
                  <div className="text-[12px] tracking-[0.08em] uppercase text-[#C4A35A] mb-1 font-medium">Email</div>
                  <a href="mailto:hello@naveengaur.com" className="text-[16px] text-white font-medium hover:text-[#C4A35A] transition-colors block">
                    hello@naveengaur.com
                  </a>
                </div>

                <div className="bg-[#222222] p-4 rounded-lg border border-white/[0.08]">
                  <div className="text-[12px] tracking-[0.08em] uppercase text-[#C4A35A] mb-1 font-medium">Phone / WhatsApp</div>
                  <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="text-[16px] text-white font-medium hover:text-[#25D366] transition-colors block">
                    +91 99208 99845
                  </a>
                </div>

                <div className="bg-[#222222] p-4 rounded-lg border border-white/[0.08]">
                  <div className="text-[12px] tracking-[0.08em] uppercase text-[#C4A35A] mb-1.5 font-medium">Current Status</div>
                  <div className="text-[15px] text-white font-medium flex items-center gap-2.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#25D366] shadow-[0_0_10px_rgba(37,211,102,0.8)] animate-pulse" />
                    Available for Q4 projects
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-6 mt-6 border-t border-white/[0.08] text-[13.5px] text-white/60 space-y-2">
              <div className="flex items-center gap-2">
                <span className="text-[#C4A35A]">✓</span> Global timezone overlap (USA, UK, EU &amp; IST)
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[#C4A35A]">✓</span> Response within 24 hours guaranteed
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[#C4A35A]">✓</span> Direct senior developer communication
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

