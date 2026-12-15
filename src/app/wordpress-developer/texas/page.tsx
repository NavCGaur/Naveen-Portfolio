import { Metadata } from "next";
import Link from "next/link";
import Nav from "@/components/layout/Nav";
import Footer from "@/components/layout/Footer";
import TexasQuoteSection from "@/components/texas/TexasQuoteSection";

export const metadata: Metadata = {
  title: "Remote WordPress Developer for Texas Businesses | Naveen Gaur",
  description:
    "Senior remote WordPress developer serving Texas businesses (Austin, Dallas, Houston, Georgetown & San Antonio). High-converting WordPress builds, Core Web Vitals speed optimization, WooCommerce, and local SEO.",
  alternates: {
    canonical: "https://naveengaur.com/wordpress-developer/texas",
  },
  openGraph: {
    title: "Remote WordPress Developer for Texas Businesses | Naveen Gaur",
    description:
      "Reliable remote WordPress engineering, speed rescue, WooCommerce, and technical SEO for Texas companies — backed by real Texas client results.",
    url: "https://naveengaur.com/wordpress-developer/texas",
    siteName: "Naveen Gaur",
    type: "website",
  },
};

const services = [
  {
    num: "01",
    title: "Business Website Development",
    body: "Lead-focused WordPress websites with clear service pages, conversion-ready quote forms, and fast mobile usability.",
  },
  {
    num: "02",
    title: "WordPress Redesign & Speed Rescue",
    body: "Modernizing legacy Texas company websites with clean UI, stronger content hierarchy, and 90+ mobile Core Web Vitals.",
  },
  {
    num: "03",
    title: "WooCommerce & Booking Flows",
    body: "Scalable e-commerce storefronts and service booking workflows with clean checkout logic, caching, and reliable integrations.",
  },
  {
    num: "04",
    title: "Technical SEO, AEO & Local Search",
    body: "Clean heading structure, JSON-LD schema markup, Google Business Profile alignment, and fast crawlable architecture.",
  },
];

const industries = [
  "Health, Wellness & Private Practices",
  "B2B, Consulting & Professional Firms",
  "Home, Field & Local Service Companies",
  "WooCommerce & Online Retail Brands",
];

const processSteps = [
  { step: "01", title: "Project Discussion", desc: "15-minute Google Meet or async brief around Central Time." },
  { step: "02", title: "Technical Audit & Scope", desc: "Clear milestones, deliverables, and transparent pricing." },
  { step: "03", title: "Architecture & Design", desc: "Conversion-focused layout and clean content structure." },
  { step: "04", title: "WordPress Engineering", desc: "Lean custom code, Elementor/ACF, and zero plugin bloat." },
  { step: "05", title: "Speed, SEO & QA Testing", desc: "Core Web Vitals tuning, schema markup, and mobile checks." },
  { step: "06", title: "Launch & Ongoing Care", desc: "Zero-downtime deployment with optional monthly maintenance." },
];

const faqs = [
  {
    q: "How does remote collaboration work with Texas Central Time (CST/CDT)?",
    a: "My evening availability window (7:00–11:00 PM IST) overlaps directly with Texas mornings and early afternoons (CST/CDT). I coordinate milestones, Loom walkthroughs, and live Google Meet check-ins around your schedule so you always have full visibility.",
  },
  {
    q: "Have you worked with Texas-based businesses before?",
    a: "Yes. For example, I partner with Kat Grace Healing in Georgetown, Texas (katgrace.com) — handling a full WordPress redesign, mobile performance optimization, local SEO & Google Business Profile setup, and ongoing monthly maintenance.",
  },
  {
    q: "Can you redesign my current WordPress site without losing SEO?",
    a: "Yes. I preserve existing URL structures, configure 301 redirects wherever needed, deploy clean Schema markup, verify Google Search Console, and improve mobile page speed so your search visibility strengthens rather than drops.",
  },
  {
    q: "Do you offer ongoing WordPress maintenance after launch?",
    a: "Yes. After launch, you can opt into supervised staging-tested updates, off-site encrypted backups, 24/7 uptime/security monitoring, and priority support retainers starting at $49/month.",
  },
];

export default function TexasWordPressDeveloperPage() {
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
            "name": "Texas",
            "item": "https://naveengaur.com/wordpress-developer/texas",
          },
        ],
      },
      {
        "@type": "ProfessionalService",
        "@id": "https://naveengaur.com/wordpress-developer/texas#service",
        "name": "Naveen Gaur — Remote WordPress Developer for Texas Businesses",
        "url": "https://naveengaur.com/wordpress-developer/texas",
        "image": "https://naveengaur.com/images/projects/Naveen_profile_pic.jpg",
        "description":
          "Remote WordPress development, Core Web Vitals optimization, WooCommerce engineering, and technical/local SEO for businesses across Texas.",
        "priceRange": "$$",
        "telephone": "+91-9920899845",
        "email": "hello@naveengaur.com",
        "areaServed": {
          "@type": "State",
          "name": "Texas",
        },
        "address": {
          "@type": "PostalAddress",
          "addressCountry": "IN",
        },
      },
      {
        "@type": "FAQPage",
        "@id": "https://naveengaur.com/wordpress-developer/texas#faq",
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
                <span className="text-[#C4A35A] font-medium">Texas</span>
              </nav>

              <span className="text-[11px] font-mono tracking-[0.14em] uppercase text-[#C4A35A] bg-[#C4A35A]/10 border border-[#C4A35A]/25 px-3 py-1 rounded-full">
                REMOTE_US // TEXAS
              </span>
            </div>

            <h1 className="font-serif text-[clamp(34px,5vw,60px)] tracking-[-0.025em] leading-[1.08] text-white mb-6">
              High-Converting WordPress Websites for Texas Businesses
            </h1>
            <p className="text-[18px] text-white/70 max-w-[700px] leading-[1.7] font-light mb-10">
              Reliable remote WordPress engineering for Texas service companies, wellness practices, B2B firms, and growing WooCommerce brands — built for lead generation, search visibility, and mobile speed.
            </p>

            <div className="flex flex-wrap gap-4 mb-12">
              <a
                href="#texas-quote"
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
                  International remote WordPress development from India for Texas businesses — overlapping Central Time (CST/CDT) hours, direct senior-engineer communication, clean code, and transparent milestones.
                </p>
              </div>
              <div className="text-[13px] text-white/60 font-medium md:text-right shrink-0 border-t md:border-t-0 md:border-l border-white/[0.08] pt-4 md:pt-0 md:pl-6">
                WordPress · WooCommerce
                <br />
                Elementor · Core Web Vitals · Technical SEO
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
                Practical Web Engineering for Texas Growth
              </h2>
            </div>
            <div className="md:col-span-7 space-y-4 text-[16.5px] text-white/65 leading-[1.75]">
              <p>
                From Austin, Dallas, and Houston to fast-growing communities like Georgetown, Texas businesses need websites that load fast, explain their value clearly, and turn visitors into booked calls and quote requests.
              </p>
              <p>
                I collaborate remotely with Texas founders and teams from initial technical audit through launch and ongoing growth — handling the full WordPress stack so you never have to juggle multiple freelancers.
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
                Website Development Services for Texas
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

        {/* Featured Texas Client Case Study: Kat Grace (Georgetown, TX) + Other Real Projects */}
        <section className="py-24 px-6 md:px-10 border-b border-white/[0.06]">
          <div className="max-w-[1100px] mx-auto">
            <div className="flex flex-wrap items-end justify-between gap-4 mb-12">
              <div>
                <span className="block text-[11px] font-medium tracking-[0.14em] uppercase text-[#C4A35A] mb-3">
                  Real Client Proof
                </span>
                <h2 className="font-serif text-[clamp(28px,4vw,42px)] text-white">
                  Featured Texas Client &amp; Selected Work
                </h2>
              </div>
              <Link
                href="/#projects"
                className="text-[14px] text-[#C4A35A] hover:underline font-medium"
              >
                View Full Portfolio ↗
              </Link>
            </div>

            {/* Spotlight Card: Kat Grace Healing — Georgetown, Texas */}
            <div className="bg-[#141414] border-2 border-[#C4A35A]/40 rounded-2xl p-8 md:p-10 mb-8 shadow-[0_20px_50px_rgba(0,0,0,0.35)]">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-6 pb-4 border-b border-white/10">
                <div className="flex items-center gap-2.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                  <span className="text-[12px] font-bold tracking-[0.12em] uppercase text-[#C4A35A]">
                    Texas Client Spotlight · Georgetown, TX
                  </span>
                </div>
                <a
                  href="https://katgrace.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[13px] text-[#C4A35A] hover:underline font-medium"
                >
                  katgrace.com ↗
                </a>
              </div>

              <div className="grid lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-7">
                  <h3 className="font-serif text-[26px] md:text-[30px] text-white mb-3">
                    Kat Grace Healing — WordPress Redesign, Local SEO &amp; Growth
                  </h3>
                  <p className="text-[16px] text-white/75 leading-[1.7] mb-5">
                    Kat Grace runs a trauma-informed spiritual coaching and energy healing practice based in <strong className="text-white">Georgetown, Texas</strong>. Her site needed a clearer service structure, faster mobile performance, and a stronger local and organic search foundation.
                  </p>
                  <ul className="space-y-2.5 text-[15px] text-white/70">
                    <li className="flex items-start gap-2.5">
                      <span className="text-[#C4A35A] mt-0.5">✓</span>
                      <span><strong className="text-white">Full WordPress Redesign:</strong> Restructured pages and visitor journeys to clearly separate Energy Healing and Private Integration offerings.</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <span className="text-[#C4A35A] mt-0.5">✓</span>
                      <span><strong className="text-white">Speed &amp; Technical Foundation:</strong> Improved mobile responsiveness, caching, image optimization, forms, and backup reliability.</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <span className="text-[#C4A35A] mt-0.5">✓</span>
                      <span><strong className="text-white">Georgetown, TX Local SEO &amp; AEO:</strong> Configured Rank Math Pro, Schema markup, Google Business Profile, Search Console, GA4, and YouTube SEO sync.</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <span className="text-[#C4A35A] mt-0.5">✓</span>
                      <span><strong className="text-white">Ongoing Partnership:</strong> Transitioned into a monthly growth retainer and expansion to a second website as her practice scaled.</span>
                    </li>
                  </ul>
                </div>

                <div className="lg:col-span-5 bg-[#0D0D0D] border border-white/10 rounded-xl p-6">
                  <div className="text-[11px] uppercase tracking-[0.12em] text-[#C4A35A] font-semibold mb-3">
                    Client Feedback (Katie Wheat, Georgetown TX)
                  </div>
                  <blockquote className="font-serif italic text-[16px] text-white/90 leading-[1.65] mb-4">
                    &ldquo;He has revised my entire website, increased my SEO, helped with YouTube and client relations. As my business has grown, he is implementing revisions to a second website. He goes above and beyond — professional, precise, knowledgeable, kind, and ethical.&rdquo;
                  </blockquote>
                  <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-white/10 text-[13px]">
                    <Link href="/#testimonials" className="text-[#C4A35A] hover:underline font-medium">
                      Watch Video Testimonial →
                    </Link>
                    <Link href="/audits/kat-grace-healing" className="text-white/60 hover:text-white transition-colors">
                      View Initial Audit ↗
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            {/* 2 Additional Real Client Projects */}
            <div className="grid md:grid-cols-2 gap-6">
              <a
                href="https://www.modawellness.co.uk"
                target="_blank"
                rel="noopener noreferrer"
                className="group bg-[#141414] border border-white/[0.08] hover:border-[#C4A35A]/40 rounded-xl p-7 transition-colors block"
              >
                <span className="text-[11px] font-mono uppercase tracking-widest text-[#C4A35A] block mb-2">
                  WordPress · Core Web Vitals (42 → 91 Mobile)
                </span>
                <h3 className="font-serif text-[21px] text-white group-hover:text-[#C4A35A] transition-colors mb-2">
                  Moda Wellness
                </h3>
                <p className="text-[14.5px] text-white/60 leading-[1.6]">
                  Performance overhaul, image/asset optimization, and local SEO architecture that lifted mobile PageSpeed from 42 to 91 and drove page-one rankings.
                </p>
              </a>

              <a
                href="https://wanderingtowardthelight.com"
                target="_blank"
                rel="noopener noreferrer"
                className="group bg-[#141414] border border-white/[0.08] hover:border-[#C4A35A]/40 rounded-xl p-7 transition-colors block"
              >
                <span className="text-[11px] font-mono uppercase tracking-widest text-[#C4A35A] block mb-2">
                  US Client · WordPress Stabilization &amp; Retainer
                </span>
                <h3 className="font-serif text-[21px] text-white group-hover:text-[#C4A35A] transition-colors mb-2">
                  Wandering Toward the Light
                </h3>
                <p className="text-[14.5px] text-white/60 leading-[1.6]">
                  Resolved recurring hosting suspensions and 403 errors by eliminating conflicting plugins, deploying a clean child theme, and setting up GA4 + Schema.
                </p>
              </a>
            </div>
          </div>
        </section>

        {/* Industries & Process */}
        <section className="py-24 px-6 md:px-10 bg-[#141414] border-b border-white/[0.06]">
          <div className="max-w-[1100px] mx-auto grid lg:grid-cols-12 gap-12">
            {/* Business Website Solutions */}
            <div className="lg:col-span-5">
              <span className="block text-[11px] font-medium tracking-[0.14em] uppercase text-[#C4A35A] mb-3">
                Industries Served
              </span>
              <h2 className="font-serif text-[clamp(26px,3.2vw,34px)] text-white mb-4">
                Business Website Solutions
              </h2>
              <p className="text-[15.5px] text-white/60 leading-[1.65] mb-6">
                Tailored remote WordPress development for Texas organizations:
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

            {/* Development Process */}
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
                Frequently Asked Questions — Texas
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
        <TexasQuoteSection />
      </main>
      <Footer />
    </>
  );
}

