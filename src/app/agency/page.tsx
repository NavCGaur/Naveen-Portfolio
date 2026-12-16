import { Metadata } from "next";
import Link from "next/link";
import Nav from "@/components/layout/Nav";
import Footer from "@/components/layout/Footer";
import AgencyInquirySection from "@/components/agency/AgencyInquirySection";

export const metadata: Metadata = {
  title: "White-Label WordPress Developer for Agencies | Naveen Gaur",
  description:
    "Reliable, white-label WordPress development and overflow engineering for design and performance agencies. Strict NDAs, tracking-safe Core Web Vitals optimization, and predictable SLAs.",
  alternates: {
    canonical: "https://naveengaur.com/agency",
  },
  openGraph: {
    title: "White-Label WordPress Developer for Agencies | Naveen Gaur",
    description:
      "Silent, NDA-compliant WordPress engineering partner for agencies: Figma-to-WordPress, WooCommerce, emergency overflow, and paid-campaign speed optimization without breaking tracking.",
    url: "https://naveengaur.com/agency",
    siteName: "Naveen Gaur",
    type: "website",
  },
};

const agencyFaqs = [
  {
    q: "Can we partner on emergency overflow without a fixed monthly volume?",
    a: "Yes. Alongside ongoing monthly retainers, I support agencies on an on-demand overflow basis for urgent speed rescues, complex builds, and campaign landing pages—with clear per-project scopes and zero forced minimums.",
  },
  {
    q: "How do you optimize mobile speed on paid landing pages without breaking GTM, GA4, or Meta Pixel tracking?",
    a: "I fix the rendering stack first (LCP hero preload, Critical CSS, asset dequeuing, font subsetting) rather than blindly delaying all JavaScript. Any deferred scripts explicitly exclude gtag.js, gtm.js, fbevents.js, dataLayer, and form listeners, followed by Tag Assistant and Network-tab verification.",
  },
  {
    q: "How does white-label NDA & workflow integration work?",
    a: "I sign strict NDAs before day one, stay 100% invisible to your end clients, and integrate directly into your Slack, Asana, ClickUp, Jira, or Git workflow.",
  },
  {
    q: "What are your turnaround times and timezone overlap?",
    a: "I guarantee a 12–24 hour response SLA and maintain daily overlap windows (9:00 AM–1:00 PM IST and 7:00–11:00 PM IST) covering UK, European, and US East/Central business hours.",
  },
];

export default function AgencyPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://naveengaur.com" },
          { "@type": "ListItem", "position": 2, "name": "Agency Partnerships", "item": "https://naveengaur.com/agency" },
        ],
      },
      {
        "@type": "Service",
        "@id": "https://naveengaur.com/agency#service",
        "name": "White-Label WordPress Development & Overflow Engineering for Agencies",
        "provider": {
          "@type": "Person",
          "name": "Naveen Gaur",
          "url": "https://naveengaur.com",
        },
        "serviceType": "White-Label WordPress Development, Overflow Engineering, Tracking-Safe Speed Optimization",
        "areaServed": "Worldwide",
        "url": "https://naveengaur.com/agency",
      },
      {
        "@type": "FAQPage",
        "@id": "https://naveengaur.com/agency#faq",
        "mainEntity": agencyFaqs.map((item) => ({
          "@type": "Question",
          "name": item.q,
          "acceptedAnswer": { "@type": "Answer", "text": item.a },
        })),
      },
    ],
  };

  return (
    <>
      <Nav />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <main className="min-h-screen bg-[#0D0D0D]">
        {/* Hero Section */}
        <section className="pt-[160px] pb-24 px-6 md:px-10 border-b border-white/[0.06]">
          <div className="max-w-[900px] mx-auto">
            <span className="block text-[11px] font-medium tracking-[0.14em] uppercase text-[#C4A35A] mb-4">
              Agency Partnerships
            </span>
            <h1 className="font-serif text-[clamp(36px,5vw,64px)] tracking-[-0.025em] leading-[1.1] text-white mb-6">
              The silent technical extension of your agency.
            </h1>
            <p className="text-[18px] text-white/60 max-w-[600px] leading-[1.7] font-light mb-10">
              You design. You sell. I build. <br />
              Reliable, invisible WordPress development for agencies that need to scale without the overhead of full-time engineering hires.
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href="#apply"
                className="inline-block bg-[#C4A35A] text-[#0D0D0D] px-8 py-3.5 rounded-sm text-[15px] font-medium tracking-[0.02em] hover:bg-[#d4b46a] transition-colors duration-200"
              >
                Apply for Partnership
              </a>
            </div>
          </div>
        </section>

        {/* Value Prop Section */}
        <section className="py-24 px-6 md:px-10">
          <div className="max-w-[1100px] mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-16 lg:gap-24">
              <div>
                <h2 className="font-serif text-[clamp(28px,4vw,42px)] leading-[1.2] text-white mb-6">
                  Protecting your client relationships is my primary metric.
                </h2>
                <p className="text-[17px] text-white/55 leading-[1.7] mb-6">
                  Agencies don't just need code; they need risk management. When you hand a project to a freelancer, your reputation is on the line. I operate under the assumption that a technical failure on my end is a business failure on yours.
                </p>
                <p className="text-[17px] text-white/55 leading-[1.7]">
                  My process is built entirely around reliability, predictable communication, and absolute invisibility to your end client.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                {/* Feature 1 */}
                <div className="border-t border-white/[0.08] pt-6">
                  <span className="block text-[#C4A35A] text-[13px] font-medium tracking-wider mb-3">01 / Invisible</span>
                  <h3 className="text-white text-[18px] font-medium mb-3">100% White-Label</h3>
                  <p className="text-[14px] text-white/50 leading-[1.6]">
                    Strict NDAs signed before day one. No portfolio usage without permission. Code commits and staging environments reflect your brand, not mine.
                  </p>
                </div>
                {/* Feature 2 */}
                <div className="border-t border-white/[0.08] pt-6">
                  <span className="block text-[#C4A35A] text-[13px] font-medium tracking-wider mb-3">02 / Predictable</span>
                  <h3 className="text-white text-[18px] font-medium mb-3">Guaranteed SLAs</h3>
                  <p className="text-[14px] text-white/50 leading-[1.6]">
                    No guessing when things will be done. We establish clear turnaround times for builds, revisions, and maintenance requests upfront.
                  </p>
                </div>
                {/* Feature 3 */}
                <div className="border-t border-white/[0.08] pt-6">
                  <span className="block text-[#C4A35A] text-[13px] font-medium tracking-wider mb-3">03 / Integrated</span>
                  <h3 className="text-white text-[18px] font-medium mb-3">Your Workflow</h3>
                  <p className="text-[14px] text-white/50 leading-[1.6]">
                    I integrate directly into your Slack, Asana, Jira, or Trello. I adapt to your SOPs so your project managers don't have to learn a new system.
                  </p>
                </div>
                {/* Feature 4 */}
                <div className="border-t border-white/[0.08] pt-6">
                  <span className="block text-[#C4A35A] text-[13px] font-medium tracking-wider mb-3">04 / Scalable</span>
                  <h3 className="text-white text-[18px] font-medium mb-3">Wholesale Pricing</h3>
                  <p className="text-[14px] text-white/50 leading-[1.6]">
                    Retainer models with predictable blocks of hours, allowing you to easily mark up services and maintain healthy agency margins.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section className="py-24 px-6 md:px-10 bg-[#141414] border-y border-white/[0.06]">
          <div className="max-w-[1100px] mx-auto">
            <div className="text-center mb-16">
              <h2 className="font-serif text-[clamp(28px,4vw,42px)] text-white mb-4">Capabilities</h2>
              <p className="text-white/50 text-[16px]">What you can confidently say "Yes" to selling.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-[#0D0D0D] border border-white/[0.06] p-8 rounded-xl">
                <h3 className="text-white text-[18px] font-medium mb-4">Figma to WordPress</h3>
                <ul className="space-y-3">
                  <li className="text-[14px] text-white/50 flex items-start gap-2">
                    <span className="text-[#C4A35A] mt-0.5">▹</span> Pixel-perfect translation
                  </li>
                  <li className="text-[14px] text-white/50 flex items-start gap-2">
                    <span className="text-[#C4A35A] mt-0.5">▹</span> Custom Gutenberg Blocks
                  </li>
                  <li className="text-[14px] text-white/50 flex items-start gap-2">
                    <span className="text-[#C4A35A] mt-0.5">▹</span> Advanced Custom Fields (ACF)
                  </li>
                </ul>
              </div>

              <div className="bg-[#0D0D0D] border border-white/[0.06] p-8 rounded-xl">
                <h3 className="text-white text-[18px] font-medium mb-4">Complex eCommerce</h3>
                <ul className="space-y-3">
                  <li className="text-[14px] text-white/50 flex items-start gap-2">
                    <span className="text-[#C4A35A] mt-0.5">▹</span> WooCommerce scaling
                  </li>
                  <li className="text-[14px] text-white/50 flex items-start gap-2">
                    <span className="text-[#C4A35A] mt-0.5">▹</span> Custom checkout flows
                  </li>
                  <li className="text-[14px] text-white/50 flex items-start gap-2">
                    <span className="text-[#C4A35A] mt-0.5">▹</span> Subscription & Membership setups
                  </li>
                </ul>
              </div>

              <div className="bg-[#0D0D0D] border border-white/[0.06] p-8 rounded-xl">
                <h3 className="text-white text-[18px] font-medium mb-4">Performance &amp; Security</h3>
                <ul className="space-y-3">
                  <li className="text-[14px] text-white/50 flex items-start gap-2">
                    <span className="text-[#C4A35A] mt-0.5">▹</span> Core Web Vitals optimization
                  </li>
                  <li className="text-[14px] text-white/50 flex items-start gap-2">
                    <span className="text-[#C4A35A] mt-0.5">▹</span> High-traffic database tuning
                  </li>
                  <li className="text-[14px] text-white/50 flex items-start gap-2">
                    <span className="text-[#C4A35A] mt-0.5">▹</span> Tracking-safe paid landing page speed
                  </li>
                </ul>
              </div>
            </div>

            {/* Technical Deep-Dive Highlight for Performance & Paid-Media Agencies */}
            <div className="mt-10 bg-[#0D0D0D] border border-[#C4A35A]/30 rounded-xl p-7 md:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div>
                <span className="block text-[11px] font-semibold tracking-[0.14em] uppercase text-[#C4A35A] mb-2">
                  For Performance &amp; Paid-Media Agencies
                </span>
                <h3 className="font-serif text-[22px] text-white mb-2">
                  Fixing Slow Mobile Load Times Without Breaking Conversion Tracking
                </h3>
                <p className="text-[14.5px] text-white/65 max-w-[680px] leading-[1.6]">
                  Read my step-by-step engineering playbook on diagnosing slow WordPress mobile landing pages while keeping GTM, GA4, Meta Pixel, and <code className="text-[#C4A35A]">dataLayer</code> conversion events 100% intact.
                </p>
              </div>
              <Link
                href="/blog/wordpress-mobile-speed-without-breaking-tracking"
                className="shrink-0 inline-flex items-center gap-2 border border-[#C4A35A] text-[#C4A35A] px-6 py-3 rounded-sm text-[14px] font-medium hover:bg-[#C4A35A] hover:text-[#0D0D0D] transition-colors"
              >
                Read Engineering Playbook ↗
              </Link>
            </div>
          </div>
        </section>

        {/* Agency FAQ Section */}
        <section className="py-20 px-6 md:px-10 border-b border-white/[0.06]">
          <div className="max-w-[850px] mx-auto">
            <div className="text-center mb-12">
              <span className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#C4A35A] block mb-2">
                Agency FAQ
              </span>
              <h2 className="font-serif text-[clamp(26px,3.8vw,38px)] text-white">
                Common Questions from Agency Founders
              </h2>
            </div>

            <div className="space-y-6">
              {agencyFaqs.map((faq) => (
                <div key={faq.q} className="border-b border-white/[0.08] pb-6">
                  <h3 className="text-[18px] text-[#C4A35A] font-serif mb-2">{faq.q}</h3>
                  <p className="text-[15px] text-white/65 leading-[1.65]">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Application Form */}
        <AgencyInquirySection />
      </main>
      <Footer />
    </>
  );
}
