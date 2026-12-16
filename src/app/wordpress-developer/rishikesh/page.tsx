import { Metadata } from "next";
import Link from "next/link";
import Nav from "@/components/layout/Nav";
import Footer from "@/components/layout/Footer";
import RishikeshQuoteSection from "@/components/rishikesh/RishikeshQuoteSection";

export const metadata: Metadata = {
  title: "WordPress Developer in Rishikesh | Remote Worldwide | Naveen Gaur",
  description:
    "Senior WordPress & Full-Stack Developer based in Rishikesh, Uttarakhand, India — working remotely with businesses and agencies worldwide across the USA, UK, Europe, and India.",
  alternates: {
    canonical: "https://naveengaur.com/wordpress-developer/rishikesh",
  },
  openGraph: {
    title: "WordPress Developer in Rishikesh | Remote Worldwide | Naveen Gaur",
    description:
      "Based in Rishikesh, India and partnering remotely worldwide. High-converting WordPress builds, Core Web Vitals speed optimization, WooCommerce, and Technical SEO.",
    url: "https://naveengaur.com/wordpress-developer/rishikesh",
    siteName: "Naveen Gaur",
    type: "website",
  },
};

const services = [
  {
    num: "01",
    title: "Custom WordPress Engineering",
    body: "Fast, scalable WordPress websites and custom themes/plugins built with clean code, ACF, and zero bloat for global and local brands.",
  },
  {
    num: "02",
    title: "Core Web Vitals & Speed Rescue",
    body: "Root-cause performance optimisation—eliminating heavy plugins, fixing render-blocking scripts, and lifting mobile PageSpeed to 90+.",
  },
  {
    num: "03",
    title: "WooCommerce & Booking Platforms",
    body: "Conversion-focused online stores, session/retreat booking flows, and reliable payment or CRM integrations.",
  },
  {
    num: "04",
    title: "Technical SEO, AEO & Maintenance",
    body: "Schema markup, search-ready site architecture, Google Search Console tracking, and proactive monthly care retainers.",
  },
];

const industries = [
  "Wellness, Yoga, Retreat & Coaching Brands",
  "Global Service Businesses & B2B Consultants",
  "Digital & Design Agencies (White-Label)",
  "WooCommerce & Direct-to-Consumer Stores",
];

const processSteps = [
  { step: "01", title: "Discovery Call", desc: "15-minute Google Meet scheduled in your local timezone." },
  { step: "02", title: "Audit & Scope", desc: "Clear technical diagnosis, milestones, and fixed quote." },
  { step: "03", title: "UX & Architecture", desc: "Clean conversion hierarchy and search-friendly structure." },
  { step: "04", title: "Clean Development", desc: "Lean WordPress engineering with staging previews." },
  { step: "05", title: "Speed & SEO QA", desc: "Core Web Vitals, schema markup, and cross-device testing." },
  { step: "06", title: "Launch & Retainer", desc: "Zero-downtime go-live with optional ongoing monthly care." },
];

const faqs = [
  {
    q: "Where are you based, and do you work with clients outside India?",
    a: "I am based in Rishikesh, Uttarakhand, India (IST / UTC+5:30) and work remotely with clients worldwide—including businesses and agencies in the USA, United Kingdom, Europe, and across India.",
  },
  {
    q: "How do you manage timezones when working remotely from Rishikesh?",
    a: "I maintain dedicated daily call windows (6:00–7:00 AM, 9:00 AM–1:00 PM, and 7:00–11:00 PM IST) that overlap directly with UK/European business hours and US East/Central mornings, plus async Loom walkthroughs and direct WhatsApp/email communication.",
  },
  {
    q: "Can local businesses in Rishikesh, Dehradun, or across India hire you too?",
    a: "Yes. While most of my projects are remote international engagements, I also work with wellness centres, retreat studios, hospitality brands, and growing businesses in Rishikesh, Uttarakhand, and across India.",
  },
  {
    q: "What happens after my website launches?",
    a: "You can choose ongoing monthly maintenance starting at $49/month—covering staging-tested updates, off-site encrypted backups, 24/7 security monitoring, and priority support.",
  },
];

export default function RishikeshWordPressDeveloperPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "Home",
            "item": "https://naveengaur.com",
          },
          {
            "@type": "ListItem",
            "position": 2,
            "name": "WordPress Developer",
            "item": "https://naveengaur.com/freelance-wordpress-developer",
          },
          {
            "@type": "ListItem",
            "position": 3,
            "name": "Rishikesh",
            "item": "https://naveengaur.com/wordpress-developer/rishikesh",
          },
        ],
      },
      {
        "@type": "ProfessionalService",
        "@id": "https://naveengaur.com/wordpress-developer/rishikesh#service",
        "name": "Naveen Gaur — WordPress Developer in Rishikesh (Remote Worldwide)",
        "url": "https://naveengaur.com/wordpress-developer/rishikesh",
        "image": "https://naveengaur.com/images/projects/Naveen_profile_pic.jpg",
        "description":
          "Senior WordPress & Full-Stack Developer based in Rishikesh, Uttarakhand, India, delivering custom WordPress builds, Core Web Vitals optimisation, WooCommerce, and technical SEO for clients worldwide.",
        "priceRange": "$$",
        "telephone": "+91-9920899845",
        "email": "hello@naveengaur.com",
        "address": {
          "@type": "PostalAddress",
          "addressLocality": "Rishikesh",
          "addressRegion": "Uttarakhand",
          "addressCountry": "IN",
        },
        "areaServed": [
          { "@type": "City", "name": "Rishikesh" },
          { "@type": "Country", "name": "India" },
          { "@type": "Country", "name": "United States" },
          { "@type": "Country", "name": "United Kingdom" },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": "https://naveengaur.com/wordpress-developer/rishikesh#faq",
        "mainEntity": faqs.map((item) => ({
          "@type": "Question",
          "name": item.q,
          "acceptedAnswer": {
            "@type": "Answer",
            "text": item.a,
          },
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
      <main className="min-h-screen bg-[#0D0D0D] text-white">
        {/* Hero Section */}
        <section className="pt-[140px] pb-20 px-6 md:px-10 border-b border-white/[0.06]">
          <div className="max-w-[1000px] mx-auto">
            {/* Breadcrumb & Tag */}
            <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
              <nav aria-label="Breadcrumb" className="text-[13px] text-white/50 flex items-center gap-2">
                <Link href="/" className="hover:text-[#C4A35A] transition-colors">
                  Home
                </Link>
                <span>/</span>
                <Link href="/freelance-wordpress-developer" className="hover:text-[#C4A35A] transition-colors">
                  WordPress Developer
                </Link>
                <span>/</span>
                <span className="text-[#C4A35A] font-medium">Rishikesh</span>
              </nav>

              <span className="text-[11px] font-mono tracking-[0.14em] uppercase text-[#C4A35A] bg-[#C4A35A]/10 border border-[#C4A35A]/25 px-3 py-1 rounded-full">
                RISHIKESH, INDIA // REMOTE WORLDWIDE
              </span>
            </div>

            <h1 className="font-serif text-[clamp(34px,5vw,60px)] tracking-[-0.025em] leading-[1.08] text-white mb-6">
              WordPress Developer in Rishikesh — Working Remotely Worldwide
            </h1>
            <p className="text-[18px] text-white/70 max-w-[720px] leading-[1.7] font-light mb-10">
              Senior full-stack WordPress engineering from Rishikesh, Uttarakhand for businesses and agencies across the USA, UK, Europe, and globally — built for speed, reliability, and measurable search growth.
            </p>

            <div className="flex flex-wrap gap-4 mb-12">
              <a
                href="#rishikesh-quote"
                className="inline-block bg-[#C4A35A] text-[#0D0D0D] px-8 py-3.5 rounded-sm text-[15px] font-semibold tracking-[0.02em] hover:bg-[#d4b46a] transition-colors duration-200"
              >
                Get a Free Quote
              </a>
              <a
                href="https://cal.com/naveen-gaur/15min"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block border border-white/20 text-white px-8 py-3.5 rounded-sm text-[15px] font-medium hover:bg-white/5 hover:border-white/40 transition-colors duration-200"
              >
                Book a 15-Min Call
              </a>
              <Link
                href="/#projects"
                className="inline-block border border-white/10 text-white/75 px-7 py-3.5 rounded-sm text-[15px] font-medium hover:text-[#C4A35A] hover:border-[#C4A35A]/40 transition-colors duration-200"
              >
                View My Portfolio
              </Link>
            </div>

            {/* Remote Collaboration Box */}
            <div className="bg-[#141414] border border-white/[0.08] rounded-xl p-6 md:p-7 flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div>
                <span className="block text-[11px] font-semibold tracking-[0.14em] uppercase text-[#C4A35A] mb-2">
                  Local Base, Global Delivery
                </span>
                <p className="text-[15px] text-white/80 leading-[1.6] max-w-[680px]">
                  Working remotely from Rishikesh, India (IST / UTC+5:30) with structured call windows for US, UK, EU, and APAC teams — direct senior developer communication, clean code, and transparent milestones.
                </p>
              </div>
              <div className="text-[13px] text-white/60 font-medium md:text-right shrink-0 border-t md:border-t-0 md:border-l border-white/[0.08] pt-4 md:pt-0 md:pl-6">
                WordPress · WooCommerce
                <br />
                Next.js · Core Web Vitals · Technical SEO
              </div>
            </div>
          </div>
        </section>

        {/* Global Remote Engineering */}
        <section className="py-20 px-6 md:px-10 border-b border-white/[0.06]">
          <div className="max-w-[1000px] mx-auto grid md:grid-cols-12 gap-10 items-start">
            <div className="md:col-span-5">
              <span className="block text-[11px] font-medium tracking-[0.14em] uppercase text-[#C4A35A] mb-3">
                Built for Global Standards
              </span>
              <h2 className="font-serif text-[clamp(26px,3.5vw,38px)] leading-[1.15] text-white">
                Focused Engineering from the Foothills to Worldwide Teams
              </h2>
            </div>
            <div className="md:col-span-7 space-y-4 text-[16.5px] text-white/65 leading-[1.75]">
              <p>
                Based in Rishikesh, I partner remotely with founders, clinics, e-commerce stores, and digital agencies worldwide who want senior full-stack execution without agency layers or account-manager delays.
              </p>
              <p>
                Whether you are across the globe in Texas or London, or building a wellness, hospitality, or service business locally in Uttarakhand and India, you work directly with me from technical audit to launch and ongoing support.
              </p>
            </div>
          </div>
        </section>

        {/* Services 01 - 04 */}
        <section className="py-24 px-6 md:px-10 bg-[#141414] border-b border-white/[0.06]">
          <div className="max-w-[1100px] mx-auto">
            <div className="mb-14">
              <span className="block text-[11px] font-medium tracking-[0.14em] uppercase text-[#C4A35A] mb-3">
                Capabilities
              </span>
              <h2 className="font-serif text-[clamp(28px,4vw,42px)] text-white">
                Remote WordPress &amp; Web Engineering Services
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {services.map((s) => (
                <div
                  key={s.num}
                  className="bg-[#0D0D0D] border border-white/[0.08] hover:border-[#C4A35A]/40 rounded-xl p-8 transition-colors duration-200"
                >
                  <span className="block font-mono text-[13px] text-[#C4A35A] mb-3">{s.num}</span>
                  <h3 className="font-serif text-[22px] text-white mb-3">{s.title}</h3>
                  <p className="text-[15px] text-white/60 leading-[1.65]">{s.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Selected Global Client Work (brief, linking to portfolio) */}
        <section className="py-24 px-6 md:px-10 border-b border-white/[0.06]">
          <div className="max-w-[1100px] mx-auto">
            <div className="flex flex-wrap items-end justify-between gap-4 mb-12">
              <div>
                <span className="block text-[11px] font-medium tracking-[0.14em] uppercase text-[#C4A35A] mb-3">
                  Global Track Record
                </span>
                <h2 className="font-serif text-[clamp(28px,4vw,42px)] text-white">
                  Selected Remote Client Projects
                </h2>
              </div>
              <Link
                href="/#projects"
                className="text-[14px] text-[#C4A35A] hover:underline font-medium"
              >
                View Full Portfolio ↗
              </Link>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              <a
                href="https://katgrace.com"
                target="_blank"
                rel="noopener noreferrer"
                className="group bg-[#141414] border border-white/[0.08] hover:border-[#C4A35A]/40 rounded-xl p-7 transition-colors block"
              >
                <span className="text-[11px] font-mono uppercase tracking-widest text-[#C4A35A] block mb-2">
                  USA · WordPress &amp; Local SEO
                </span>
                <h3 className="font-serif text-[21px] text-white group-hover:text-[#C4A35A] transition-colors mb-2">
                  Kat Grace Healing
                </h3>
                <p className="text-[14.5px] text-white/60 leading-[1.6]">
                  Full WordPress redesign, Georgetown TX local SEO, Schema markup, and ongoing monthly growth partnership.
                </p>
              </a>

              <a
                href="https://www.modawellness.co.uk"
                target="_blank"
                rel="noopener noreferrer"
                className="group bg-[#141414] border border-white/[0.08] hover:border-[#C4A35A]/40 rounded-xl p-7 transition-colors block"
              >
                <span className="text-[11px] font-mono uppercase tracking-widest text-[#C4A35A] block mb-2">
                  UK · Core Web Vitals (42 → 91)
                </span>
                <h3 className="font-serif text-[21px] text-white group-hover:text-[#C4A35A] transition-colors mb-2">
                  Moda Wellness
                </h3>
                <p className="text-[14.5px] text-white/60 leading-[1.6]">
                  Mobile PageSpeed rescue from 42 to 91 and Google Page 1 local search rankings for a Bath, UK aesthetics clinic.
                </p>
              </a>

              <a
                href="https://thecenteredceo.com"
                target="_blank"
                rel="noopener noreferrer"
                className="group bg-[#141414] border border-white/[0.08] hover:border-[#C4A35A]/40 rounded-xl p-7 transition-colors block"
              >
                <span className="text-[11px] font-mono uppercase tracking-widest text-[#C4A35A] block mb-2">
                  UK · Authority SEO &amp; Schema
                </span>
                <h3 className="font-serif text-[21px] text-white group-hover:text-[#C4A35A] transition-colors mb-2">
                  The Centered CEO
                </h3>
                <p className="text-[14.5px] text-white/60 leading-[1.6]">
                  Entity SEO, custom filterable Resource Hub, and 94 desktop PageSpeed for a UK executive consultant.
                </p>
              </a>
            </div>
          </div>
        </section>

        {/* Industries & Process */}
        <section className="py-24 px-6 md:px-10 bg-[#141414] border-b border-white/[0.06]">
          <div className="max-w-[1100px] mx-auto grid lg:grid-cols-12 gap-12">
            <div className="lg:col-span-5">
              <span className="block text-[11px] font-medium tracking-[0.14em] uppercase text-[#C4A35A] mb-3">
                Who I Work With
              </span>
              <h2 className="font-serif text-[clamp(26px,3.2vw,34px)] text-white mb-4">
                Remote Website Solutions
              </h2>
              <p className="text-[15.5px] text-white/60 leading-[1.65] mb-6">
                Tailored WordPress engineering for teams worldwide and in Uttarakhand:
              </p>
              <ul className="space-y-3.5">
                {industries.map((item) => (
                  <li key={item} className="flex items-center gap-3 text-[15.5px] text-white/85 bg-[#0D0D0D] border border-white/[0.06] px-4 py-3 rounded-lg">
                    <span className="text-[#C4A35A]">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-7">
              <span className="block text-[11px] font-medium tracking-[0.14em] uppercase text-[#C4A35A] mb-3">
                Workflow
              </span>
              <h2 className="font-serif text-[clamp(26px,3.2vw,34px)] text-white mb-6">
                My Remote Development Process
              </h2>
              <div className="grid sm:grid-cols-2 gap-4">
                {processSteps.map((item) => (
                  <div key={item.step} className="bg-[#0D0D0D] border border-white/[0.06] p-5 rounded-xl">
                    <span className="font-mono text-[12px] text-[#C4A35A] block mb-1">{item.step}</span>
                    <div className="text-[16px] font-semibold text-white mb-1">{item.title}</div>
                    <div className="text-[13.5px] text-white/55 leading-[1.5]">{item.desc}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-24 px-6 md:px-10 border-b border-white/[0.06]">
          <div className="max-w-[850px] mx-auto">
            <div className="text-center mb-14">
              <span className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#C4A35A] block mb-2">
                Clear Answers
              </span>
              <h2 className="font-serif text-[clamp(28px,4vw,40px)] text-white">
                Frequently Asked Questions — Rishikesh &amp; Remote
              </h2>
            </div>

            <div className="space-y-7">
              {faqs.map((faq) => (
                <div key={faq.q} className="border-b border-white/[0.08] pb-6">
                  <h3 className="text-[18px] text-[#C4A35A] font-serif mb-2">{faq.q}</h3>
                  <p className="text-[15.5px] text-white/65 leading-[1.65]">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Synchronized Quote Form + WhatsApp + Cal.com */}
        <RishikeshQuoteSection />
      </main>
      <Footer />
    </>
  );
}

