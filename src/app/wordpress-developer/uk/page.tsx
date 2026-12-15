import { Metadata } from "next";
import Link from "next/link";
import Nav from "@/components/layout/Nav";
import Footer from "@/components/layout/Footer";
import UkQuoteSection from "@/components/uk/UkQuoteSection";

export const metadata: Metadata = {
  title: "Remote WordPress Developer for UK Businesses | Naveen Gaur",
  description:
    "Senior remote WordPress developer serving UK businesses across London, Bath, Wiltshire, Bristol, and Manchester. High-converting WordPress builds, Core Web Vitals speed optimization (42 to 91+), WooCommerce, and UK local SEO.",
  alternates: {
    canonical: "https://naveengaur.com/wordpress-developer/uk",
  },
  openGraph: {
    title: "Remote WordPress Developer for UK Businesses | Naveen Gaur",
    description:
      "Reliable remote WordPress engineering, Core Web Vitals optimization, WooCommerce, and local SEO for UK companies — featuring Moda Wellness near Bath (BA14 6QB).",
    url: "https://naveengaur.com/wordpress-developer/uk",
    siteName: "Naveen Gaur",
    type: "website",
  },
};

const services = [
  {
    num: "01",
    title: "Business Website Development",
    body: "Lead-focused WordPress websites with clear service pages, conversion-ready enquiry forms, and fast mobile usability for UK customers.",
  },
  {
    num: "02",
    title: "WordPress Redesign & Speed Rescue",
    body: "Modernising slow UK websites by removing plugin bloat, optimising assets, and lifting mobile Core Web Vitals to 90+ without breaking layouts.",
  },
  {
    num: "03",
    title: "WooCommerce & Clinic Booking Flows",
    body: "Scalable e-commerce storefronts and service booking workflows with reliable checkout, caching, and third-party CRM or calendar integrations.",
  },
  {
    num: "04",
    title: "UK Local SEO, Schema & AEO",
    body: "Clean heading hierarchy, JSON-LD schema markup, Google Business Profile alignment, and Google Maps integration built for UK search intent.",
  },
];

const industries = [
  "Aesthetics, Clinics & Wellness Studios",
  "Consultants, Executive Coaches & B2B Firms",
  "Local Trade & Service Businesses across the UK",
  "WooCommerce & Direct-to-Consumer Brands",
];

const processSteps = [
  { step: "01", title: "Project Discussion", desc: "15-minute Google Meet or brief during UK business hours." },
  { step: "02", title: "Technical Audit & Scope", desc: "Clear milestones, deliverables, and transparent pricing." },
  { step: "03", title: "Architecture & Design", desc: "Conversion-focused layout and clean content structure." },
  { step: "04", title: "WordPress Engineering", desc: "Lean custom code, Elementor/ACF, and zero plugin bloat." },
  { step: "05", title: "Speed, SEO & QA Testing", desc: "Core Web Vitals tuning, schema markup, and mobile checks." },
  { step: "06", title: "Launch & Ongoing Care", desc: "Zero-downtime deployment with optional monthly maintenance." },
];

const faqs = [
  {
    q: "How does remote collaboration work with UK time (GMT/BST)?",
    a: "My working windows (9:00 AM–1:00 PM IST and 7:00–11:00 PM IST) give you direct overlap across UK mornings and afternoons (GMT/BST). You get fast responses, Loom walkthroughs, and live Google Meet check-ins on your schedule.",
  },
  {
    q: "Have you worked with UK-based businesses before?",
    a: "Yes. For example, I worked with Moda Wellness (modawellness.co.uk) at Orchard Studio, Avonview Farm near Bath (BA14 6QB), lifting mobile PageSpeed from 42 to 91 and achieving Google Page 1 local rankings, as well as UK executive brand The Centered CEO (thecenteredceo.com).",
  },
  {
    q: "Can you fix a slow WordPress site without rebuilding it from scratch?",
    a: "Yes. Most slow UK WordPress sites suffer from unoptimised images, render-blocking scripts, and redundant plugins. Through root-cause optimisation, I regularly lift mobile PageSpeed into the 90s while keeping your existing design intact.",
  },
  {
    q: "Do you offer ongoing WordPress maintenance for UK clients?",
    a: "Yes. After launch or optimisation, you can opt into supervised staging-tested updates, off-site encrypted backups, 24/7 uptime/security monitoring, and priority support retainers starting at $49/month.",
  },
];

export default function UkWordPressDeveloperPage() {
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
            "name": "UK",
            "item": "https://naveengaur.com/wordpress-developer/uk",
          },
        ],
      },
      {
        "@type": "ProfessionalService",
        "@id": "https://naveengaur.com/wordpress-developer/uk#service",
        "name": "Naveen Gaur — Remote WordPress Developer for UK Businesses",
        "url": "https://naveengaur.com/wordpress-developer/uk",
        "image": "https://naveengaur.com/images/projects/Naveen_profile_pic.jpg",
        "description":
          "Remote WordPress development, Core Web Vitals optimization, WooCommerce engineering, and technical/local SEO for businesses across the United Kingdom.",
        "priceRange": "$$",
        "telephone": "+91-9920899845",
        "email": "hello@naveengaur.com",
        "areaServed": {
          "@type": "Country",
          "name": "United Kingdom",
        },
        "address": {
          "@type": "PostalAddress",
          "addressCountry": "IN",
        },
      },
      {
        "@type": "FAQPage",
        "@id": "https://naveengaur.com/wordpress-developer/uk#faq",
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
                <span className="text-[#C4A35A] font-medium">UK</span>
              </nav>

              <span className="text-[11px] font-mono tracking-[0.14em] uppercase text-[#C4A35A] bg-[#C4A35A]/10 border border-[#C4A35A]/25 px-3 py-1 rounded-full">
                REMOTE_UK // UNITED KINGDOM
              </span>
            </div>

            <h1 className="font-serif text-[clamp(34px,5vw,60px)] tracking-[-0.025em] leading-[1.08] text-white mb-6">
              High-Converting WordPress Websites for UK Businesses
            </h1>
            <p className="text-[18px] text-white/70 max-w-[700px] leading-[1.7] font-light mb-10">
              Reliable remote WordPress engineering for UK clinics, service companies, B2B consultants, and growing WooCommerce brands — built for lead generation, Google Page 1 visibility, and mobile speed.
            </p>

            <div className="flex flex-wrap gap-4 mb-12">
              <a
                href="#uk-quote"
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
                  Remote Collaboration
                </span>
                <p className="text-[15px] text-white/80 leading-[1.6] max-w-[680px]">
                  International remote WordPress development from India for UK businesses — overlapping GMT/BST business hours, direct senior-engineer communication, clean code, and transparent milestones.
                </p>
              </div>
              <div className="text-[13px] text-white/60 font-medium md:text-right shrink-0 border-t md:border-t-0 md:border-l border-white/[0.08] pt-4 md:pt-0 md:pl-6">
                WordPress · WooCommerce
                <br />
                Elementor · Core Web Vitals · UK Local SEO
              </div>
            </div>
          </div>
        </section>

        {/* Practical Web Engineering */}
        <section className="py-20 px-6 md:px-10 border-b border-white/[0.06]">
          <div className="max-w-[1000px] mx-auto grid md:grid-cols-12 gap-10 items-start">
            <div className="md:col-span-5">
              <span className="block text-[11px] font-medium tracking-[0.14em] uppercase text-[#C4A35A] mb-3">
                Built for Results
              </span>
              <h2 className="font-serif text-[clamp(26px,3.5vw,38px)] leading-[1.15] text-white">
                Practical Web Engineering for UK Growth
              </h2>
            </div>
            <div className="md:col-span-7 space-y-4 text-[16.5px] text-white/65 leading-[1.75]">
              <p>
                Across London, Bath, Wiltshire, Bristol, and Manchester, UK businesses need websites that load fast on mobile, communicate clinical or professional credibility immediately, and turn visitors into enquiries.
              </p>
              <p>
                I collaborate remotely with UK founders and clinic owners from initial technical audit through launch and ongoing growth — handling speed, security, and technical SEO under one roof.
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
                Website Development Services for the UK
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

        {/* Featured UK Client Case Study: Moda Wellness (Bath, Wiltshire) + Other Real Projects */}
        <section className="py-24 px-6 md:px-10 border-b border-white/[0.06]">
          <div className="max-w-[1100px] mx-auto">
            <div className="flex flex-wrap items-end justify-between gap-4 mb-12">
              <div>
                <span className="block text-[11px] font-medium tracking-[0.14em] uppercase text-[#C4A35A] mb-3">
                  Real Client Proof
                </span>
                <h2 className="font-serif text-[clamp(28px,4vw,42px)] text-white">
                  Featured UK Client &amp; Selected Work
                </h2>
              </div>
              <Link
                href="/#projects"
                className="text-[14px] text-[#C4A35A] hover:underline font-medium"
              >
                View Full Portfolio ↗
              </Link>
            </div>

            {/* Spotlight Card: Moda Wellness — Orchard Studio at Avonview Farm near Bath, BA14 6QB */}
            <div className="bg-[#141414] border-2 border-[#C4A35A]/40 rounded-2xl p-8 md:p-10 mb-8 shadow-[0_20px_50px_rgba(0,0,0,0.35)]">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-6 pb-4 border-b border-white/10">
                <div className="flex items-center gap-2.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                  <span className="text-[12px] font-bold tracking-[0.12em] uppercase text-[#C4A35A]">
                    UK Client Spotlight · Near Bath, Wiltshire (BA14 6QB)
                  </span>
                </div>
                <a
                  href="https://www.modawellness.co.uk"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[13px] text-[#C4A35A] hover:underline font-medium"
                >
                  modawellness.co.uk ↗
                </a>
              </div>

              <div className="grid lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-7">
                  <h3 className="font-serif text-[26px] md:text-[30px] text-white mb-2">
                    Moda Wellness — WordPress Speed Rescue &amp; Local SEO
                  </h3>
                  <p className="text-[14px] italic text-[#C4A35A] mb-4">
                    &ldquo;Elevating your confidence is the ultimate aesthetic.&rdquo; — Orchard Studio at Avonview Farm near Bath, BA14 6QB
                  </p>
                  <p className="text-[16px] text-white/75 leading-[1.7] mb-5">
                    Moda Wellness is a doctor-led medical aesthetics clinic near <strong className="text-white">Bath, Wiltshire</strong>. Their WordPress site had slow mobile load times, redundant plugins, and low local search visibility.
                  </p>
                  <ul className="space-y-2.5 text-[15px] text-white/70">
                    <li className="flex items-start gap-2.5">
                      <span className="text-[#C4A35A] mt-0.5">✓</span>
                      <span><strong className="text-white">Core Web Vitals Turnaround:</strong> Lifted mobile PageSpeed score from <strong className="text-white">42 to 91</strong> through image compression, asset cleanup, and caching tuning.</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <span className="text-[#C4A35A] mt-0.5">✓</span>
                      <span><strong className="text-white">Plugin &amp; UX Cleanup:</strong> Removed redundant plugins, improved navigation, and added a testimonials carousel and interactive Google Map.</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <span className="text-[#C4A35A] mt-0.5">✓</span>
                      <span><strong className="text-white">Page 1 Local SEO in Bath &amp; Wiltshire:</strong> Rewrote page-level metadata and search architecture, reaching Google Page 1 for local aesthetic queries within one month.</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <span className="text-[#C4A35A] mt-0.5">✓</span>
                      <span><strong className="text-white">Long-Term Growth Roadmap:</strong> Delivered a structured SEO &amp; conversion roadmap to cut paid-ad bounce rates and grow organic patient bookings.</span>
                    </li>
                  </ul>
                </div>

                <div className="lg:col-span-5 bg-[#0D0D0D] border border-white/10 rounded-xl p-6 space-y-5">
                  <div>
                    <div className="text-[11px] uppercase tracking-[0.12em] text-[#C4A35A] font-semibold mb-3">
                      Measured Impact
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div className="bg-[#141414] border border-white/[0.08] rounded-lg p-4">
                        <div className="font-serif text-[26px] text-[#C4A35A] leading-none mb-1">42 → 91</div>
                        <div className="text-[12px] text-white/60">Mobile PageSpeed</div>
                      </div>
                      <div className="bg-[#141414] border border-white/[0.08] rounded-lg p-4">
                        <div className="font-serif text-[26px] text-[#C4A35A] leading-none mb-1">Page 1</div>
                        <div className="text-[12px] text-white/60">Bath Local SEO</div>
                      </div>
                    </div>
                  </div>

                  <p className="text-[14px] text-white/65 leading-[1.6]">
                    Read the full Bath local SEO breakdown and technical audit for Moda Wellness:
                  </p>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-white/10 text-[13px]">
                    <Link href="/blog/local-seo-case-study-botox-in-bath-uk" className="text-[#C4A35A] hover:underline font-medium">
                      Read Local SEO Case Study →
                    </Link>
                    <Link href="/audits/moda-wellness" className="text-white/60 hover:text-white transition-colors">
                      View Technical Audit ↗
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            {/* 2 Additional Real Client Projects */}
            <div className="grid md:grid-cols-2 gap-6">
              <a
                href="https://thecenteredceo.com"
                target="_blank"
                rel="noopener noreferrer"
                className="group bg-[#141414] border border-white/[0.08] hover:border-[#C4A35A]/40 rounded-xl p-7 transition-colors block"
              >
                <span className="text-[11px] font-mono uppercase tracking-widest text-[#C4A35A] block mb-2">
                  UK Executive Brand · WordPress &amp; Authority SEO
                </span>
                <h3 className="font-serif text-[21px] text-white group-hover:text-[#C4A35A] transition-colors mb-2">
                  The Centered CEO
                </h3>
                <p className="text-[14.5px] text-white/60 leading-[1.6]">
                  Technical SEO, Entity Schema markup, and a filterable Elementor Resource Hub for a UK executive consultant — reaching 94 desktop PageSpeed and stronger NED search authority.
                </p>
              </a>

              <a
                href="https://katgrace.com"
                target="_blank"
                rel="noopener noreferrer"
                className="group bg-[#141414] border border-white/[0.08] hover:border-[#C4A35A]/40 rounded-xl p-7 transition-colors block"
              >
                <span className="text-[11px] font-mono uppercase tracking-widest text-[#C4A35A] block mb-2">
                  US Client · Redesign, Local SEO &amp; Retainer
                </span>
                <h3 className="font-serif text-[21px] text-white group-hover:text-[#C4A35A] transition-colors mb-2">
                  Kat Grace Healing
                </h3>
                <p className="text-[14.5px] text-white/60 leading-[1.6]">
                  Full WordPress redesign, Rank Math Pro &amp; Schema setup, mobile performance tuning, and ongoing monthly growth partnership.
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
                Industries Served
              </span>
              <h2 className="font-serif text-[clamp(26px,3.2vw,34px)] text-white mb-4">
                Business Website Solutions
              </h2>
              <p className="text-[15.5px] text-white/60 leading-[1.65] mb-6">
                Tailored remote WordPress development for UK organisations:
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
                My Development Process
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
                Frequently Asked Questions — UK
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
        <UkQuoteSection />
      </main>
      <Footer />
    </>
  );
}

