import {
  ArrowRight,
  BadgeCheck,
  Building2,
  Clock3,
  MapPin,
  Phone,
  Plane,
  ShieldCheck,
  Sparkles,
  Sun,
  Trees,
  Waves,
} from "lucide-react";

const pricePerSqYard = 18500;
const plotSizes = [200, 240, 300, 400, 500, 600];
const phoneNumber = "7013806196";
const phoneHref = `tel:${phoneNumber}`;
const whatsappHref = `https://wa.me/91${phoneNumber}`;

const formatCurrency = (amount: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);

const stats = [
  { label: "Price per Sq. Yard", value: formatCurrency(pricePerSqYard) },
  { label: "Plot Sizes", value: "200 – 600 Sq. Yards" },
  { label: "Approval", value: "VMRDA Registered Layout" },
];

const highlights = [
  {
    title: "VMRDA Approved Layout",
    description:
      "Invest with confidence in a 100% clear-title project that meets every VMRDA regulation and promises assured development.",
    icon: ShieldCheck,
  },
  {
    title: "6-Lane NH-16 Frontage",
    description:
      "Commanding frontage on the Vizag–Kolkata corridor (NH-16 / AH-45) keeps you connected while ensuring strong appreciation.",
    icon: MapPin,
  },
  {
    title: "Premium Infrastructure",
    description:
      "Designer grand entrance, concealed cabling, paved black-top roads, LED street lighting, and stormwater network built for the future.",
    icon: BadgeCheck,
  },
  {
    title: "Green & Secure Living",
    description:
      "Avenue plantations on every road, landscaped parks, curated seating zones, and a fully secured compound wall around the layout.",
    icon: Trees,
  },
];

const locationAdvantages = [
  {
    title: "Miracle Software Park & Gum City",
    distance: "5 minutes",
    description:
      "Walkable access to 900-acre technology and electronics ecosystems that will power job growth and rental demand.",
    icon: Building2,
  },
  {
    title: "Bhogapuram International Airport",
    distance: "15 minutes",
    description:
      "Strategically located next to the upcoming Greenfield International Airport that is poised to transform the region.",
    icon: Plane,
  },
  {
    title: "Visakhapatnam City Core",
    distance: "40 minutes",
    description:
      "Reach Vizag’s educational, healthcare, and entertainment hubs quickly while enjoying the calm of a destination township.",
    icon: Clock3,
  },
];

const lifestyleAmenities = [
  {
    title: "Avenue Plantations",
    description:
      "Double-row native avenue plantations across every internal road for year-round shade and oxygen-rich surroundings.",
    icon: Trees,
  },
  {
    title: "24×7 Electricity",
    description:
      "Underground power network with transformer yards and LED lighting to keep the community bright and efficient.",
    icon: Sun,
  },
  {
    title: "Secure Perimeter",
    description:
      "Compounded boundary with gated access, CCTV monitoring readiness, and round-the-clock security provision.",
    icon: ShieldCheck,
  },
  {
    title: "Smart Water Management",
    description:
      "Wide overhead water tank with dedicated sumps plus stormwater drains to keep the layout future climate ready.",
    icon: Waves,
  },
];

const appreciationDrivers = [
  {
    title: "North Coastal Growth Hub",
    description:
      "Visakhapatnam’s smart city expansion, upcoming IT parks, and Pharma & Electronics clusters create sustained land demand.",
    icon: Sparkles,
  },
  {
    title: "Tourism & Logistics",
    description:
      "Gateway between Vizag’s tourism belt and the upcoming logistics hub around Bhogapuram accelerates economic activity.",
    icon: Plane,
  },
  {
    title: "Connected Lifestyle",
    description:
      "Top schools, resorts, hospitals, and weekend getaways are all within a short scenic drive through the coastal corridor.",
    icon: MapPin,
  },
];

const faqs = [
  {
    question: "What plot sizes can I book?",
    answer:
      "Choose from thoughtfully carved 200, 240, 300, 400, 500, and 600 Sq. Yard plots. Corner and park-facing options are available on request.",
  },
  {
    question: "Are bank loans available for this project?",
    answer:
      "Yes. The layout is VMRDA approved and eligible for leading nationalized and private bank funding. Loan facilitation support is provided on request.",
  },
  {
    question: "How soon can I start constructing my dream home?",
    answer:
      "Primary infrastructure works are already underway. Once registration is complete, you can begin construction immediately as per VMRDA norms.",
  },
];

export default function Home() {
  return (
    <main className="relative overflow-hidden bg-slate-950 text-slate-100">
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute left-1/2 top-[-28rem] h-[60rem] w-[60rem] -translate-x-1/2 rounded-full bg-emerald-500/20 blur-3xl" />
        <div className="absolute right-[-10rem] top-[20rem] h-[48rem] w-[48rem] rounded-full bg-cyan-500/10 blur-3xl" />
      </div>

      <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-8 sm:px-8">
        <div>
          <p className="text-sm uppercase tracking-[0.2em] text-emerald-300/80">
            Bhogapuram Gateway
          </p>
          <p className="mt-1 text-xl font-semibold text-white">
            Coastal Growth Corridor
          </p>
        </div>
        <a
          href={phoneHref}
          className="group inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-5 py-2 text-sm font-medium text-white transition hover:border-emerald-300/70 hover:bg-emerald-400/20"
        >
          Call {phoneNumber}
          <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
        </a>
      </header>

      <section
        id="hero"
        className="relative mx-auto flex w-full max-w-6xl flex-col gap-12 px-6 pb-16 pt-8 sm:px-8 md:flex-row md:items-center md:justify-between md:gap-16 md:pb-20 md:pt-12"
      >
        <div className="max-w-2xl space-y-8">
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/40 bg-emerald-400/15 px-4 py-1 text-sm font-semibold uppercase tracking-[0.2em] text-emerald-200">
            Exclusive Gated Community Plots
          </span>
          <h1 className="text-4xl font-semibold leading-tight text-white sm:text-5xl">
            Bhogapuram – Your Gateway to Smart Investment
          </h1>
          <p className="text-lg text-slate-200/80 sm:text-xl">
            Own a premium plot on Vizag&apos;s fastest-growing corridor at just{" "}
            <strong className="text-white">{formatCurrency(pricePerSqYard)}</strong>{" "}
            per Sq. Yard. Direct highway frontage, VMRDA approvals, and proximity
            to the upcoming international airport make this the most future-proof
            investment in the region.
          </p>

          <div className="flex flex-wrap gap-4">
            <a
              href={phoneHref}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-emerald-400 px-6 py-3 text-base font-semibold text-slate-900 transition hover:bg-emerald-300"
            >
              Book a Site Visit
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/30 px-6 py-3 text-base font-semibold text-white transition hover:border-emerald-300 hover:text-emerald-200"
            >
              WhatsApp Updates
            </a>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-white/10 bg-white/[0.07] px-5 py-4 text-sm backdrop-blur"
              >
                <p className="text-emerald-200/90">{stat.label}</p>
                <p className="mt-1 text-lg font-semibold text-white">
                  {stat.value}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="relative w-full max-w-xl overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-8 shadow-2xl shadow-emerald-500/10 backdrop-blur">
          <div className="absolute -top-24 right-0 h-48 w-48 rounded-full bg-emerald-500/30 blur-3xl" />
          <div className="relative space-y-6">
            <p className="text-sm uppercase tracking-[0.2em] text-emerald-200">
              Investment Snapshot
            </p>
            <p className="text-4xl font-semibold text-white">
              {formatCurrency(pricePerSqYard)} / Sq. Yard
            </p>
            <p className="text-sm text-slate-200/70">
              Choose flexible plot sizes, pay with easy installments, and secure
              your stake before airport operations commence.
            </p>
            <div className="grid gap-4 rounded-2xl border border-white/10 bg-slate-900/60 p-4 text-sm">
              <div className="flex items-center justify-between">
                <span className="text-slate-300">Registration Ready</span>
                <BadgeCheck className="h-5 w-5 text-emerald-300" />
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-300">
                  DTCP & Local Body Compliant Infrastructure
                </span>
                <ShieldCheck className="h-5 w-5 text-emerald-300" />
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-300">
                  Loan Facilitation up to 75%*
                </span>
                <Building2 className="h-5 w-5 text-emerald-300" />
              </div>
            </div>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-emerald-400 bg-emerald-400/10 px-5 py-3 text-sm font-semibold text-emerald-200 transition hover:bg-emerald-400/20"
            >
              Download Brochure
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>

      <section
        id="highlights"
        className="mx-auto w-full max-w-6xl px-6 py-16 sm:px-8 md:py-20"
      >
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl space-y-3">
            <p className="text-sm uppercase tracking-[0.2em] text-emerald-200/80">
              Project Highlights
            </p>
            <h2 className="text-3xl font-semibold text-white sm:text-4xl">
              Everything you expect from a future-ready community
            </h2>
          </div>
          <p className="max-w-xl text-base text-slate-200/70">
            Spread across a scenic expanse in Bhogapuram, each detail—from
            entrance boulevard to underground cabling—has been designed to
            deliver premium urban living with resort-like calm.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {highlights.map((item) => (
            <div
              key={item.title}
              className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] p-8 transition hover:border-emerald-300/40 hover:bg-white/[0.08]"
            >
              <div className="absolute -right-16 -top-16 h-40 w-40 rounded-full bg-emerald-500/10 blur-3xl transition group-hover:bg-emerald-400/20" />
              <item.icon className="h-10 w-10 text-emerald-300" />
              <h3 className="mt-6 text-xl font-semibold text-white">
                {item.title}
              </h3>
              <p className="mt-3 text-base text-slate-200/70">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section
        id="location"
        className="relative mx-auto w-full max-w-6xl overflow-hidden rounded-4xl border border-white/10 bg-white/[0.03] px-6 py-16 sm:px-8 md:px-12"
      >
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-emerald-500/10 via-transparent to-cyan-500/10" />
        <div className="grid gap-10 md:grid-cols-[1.2fr_minmax(0,1fr)] md:items-center">
          <div className="space-y-6">
            <p className="text-sm uppercase tracking-[0.2em] text-emerald-200/80">
              Location Advantage
            </p>
            <h2 className="text-3xl font-semibold text-white sm:text-4xl">
              On the Vizag–Bhogapuram golden corridor
            </h2>
            <p className="text-base text-slate-200/70">
              Step into the epicentre of North Andhra&apos;s transformation.
              With massive investments in IT, aerospace, tourism, and
              infrastructure, Bhogapuram is evolving into a smart destination
              city that blends business with seaside leisure.
            </p>

            <div className="grid gap-4 sm:grid-cols-3">
              {locationAdvantages.map((item) => (
                <div
                  key={item.title}
                  className="rounded-3xl border border-white/10 bg-slate-950/60 px-5 py-6 text-sm backdrop-blur"
                >
                  <div className="flex items-center gap-3">
                    <item.icon className="h-5 w-5 text-emerald-300" />
                    <span className="text-emerald-200/90">{item.distance}</span>
                  </div>
                  <h3 className="mt-4 text-base font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-slate-200/70">{item.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative w-full overflow-hidden rounded-3xl border border-white/20 bg-slate-900/70 p-8 text-sm shadow-2xl shadow-emerald-500/10 backdrop-blur">
            <div className="mb-6 flex items-center gap-3 text-emerald-200">
              <MapPin className="h-5 w-5" />
              <span className="uppercase tracking-[0.2em]">Direct Highway Plot</span>
            </div>
            <ul className="space-y-4 text-slate-200/80">
              <li className="flex items-start gap-3">
                <span className="mt-1 inline-block h-2 w-2 rounded-full bg-emerald-300" />
                <span>
                  Located right on NH-16 (AH-45) with 200 ft approach road and
                  quick access to the proposed Vizag beach corridor expressway.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1 inline-block h-2 w-2 rounded-full bg-emerald-300" />
                <span>
                  Equidistant from educational institutions, premium resorts, and
                  upcoming industrial belts that promise high rental yields.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1 inline-block h-2 w-2 rounded-full bg-emerald-300" />
                <span>
                  Excellent public transport connectivity with 6-lane roadway and
                  proposed metro rail extension plans in the pipeline.
                </span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section
        id="investment"
        className="mx-auto w-full max-w-6xl px-6 py-16 sm:px-8 md:py-20"
      >
        <div className="grid gap-10 md:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] md:items-start">
          <div className="space-y-6">
            <p className="text-sm uppercase tracking-[0.2em] text-emerald-200/80">
              Investment Blueprint
            </p>
            <h2 className="text-3xl font-semibold text-white sm:text-4xl">
              Transparent pricing with flexible plot sizes
            </h2>
            <p className="text-base text-slate-200/70">
              Secure your land bank with ready-to-register plots and explore
              easy installment plans. Our advisors help with documentation,
              loan processing, and custom villa designs so you can fast-track
              construction.
            </p>

            <div className="space-y-4 rounded-3xl border border-white/10 bg-white/[0.04] p-6">
              {appreciationDrivers.map((item) => (
                <div key={item.title} className="flex items-start gap-4">
                  <div className="rounded-full bg-emerald-400/10 p-3">
                    <item.icon className="h-5 w-5 text-emerald-300" />
                  </div>
                  <div>
                    <p className="text-base font-semibold text-white">
                      {item.title}
                    </p>
                    <p className="mt-1 text-sm text-slate-200/70">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-4xl border border-white/10 bg-slate-900/70 p-6 shadow-2xl shadow-emerald-500/10 backdrop-blur">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-semibold text-white">
                Plot Size & Investment Matrix
              </h3>
              <span className="rounded-full border border-emerald-400/40 px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-emerald-200/80">
                Limited Release
              </span>
            </div>
            <div className="mt-6 grid gap-3 text-sm">
              {plotSizes.map((size) => {
                const investment = size * pricePerSqYard;
                return (
                  <div
                    key={size}
                    className="flex flex-col gap-1 rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-4 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div>
                      <p className="text-lg font-semibold text-white">
                        {size} Sq. Yards
                      </p>
                      <p className="text-xs uppercase tracking-[0.2em] text-emerald-200/90">
                        Total Investment
                      </p>
                    </div>
                    <div className="text-right sm:text-left">
                      <p className="text-lg font-semibold text-emerald-200">
                        {formatCurrency(investment)}
                      </p>
                      <p className="text-xs text-slate-200/60">
                        Est. EMI from {formatCurrency(Math.round(investment / 120))}
                        /month*
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
            <p className="mt-6 text-xs text-slate-400">
              *Indicative EMI for reference with 10-year loan tenure at prevailing
              market rates. Final EMI depends on lender terms.
            </p>
            <a
              href={phoneHref}
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-emerald-400 px-6 py-3 text-sm font-semibold text-slate-900 transition hover:bg-emerald-300"
            >
              Speak to an Investment Advisor
              <Phone className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>

      <section
        id="amenities"
        className="mx-auto w-full max-w-6xl px-6 pb-16 sm:px-8 md:pb-20"
      >
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.2em] text-emerald-200/80">
              Lifestyle Essentials
            </p>
            <h2 className="mt-3 text-3xl font-semibold text-white sm:text-4xl">
              Infrastructure that keeps pace with your ambitions
            </h2>
          </div>
          <p className="max-w-xl text-base text-slate-200/70">
            A perfect blend of nature, innovation, and safety ensures that
            you&apos;re always connected, comfortable, and proud to call this
            community home.
          </p>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {lifestyleAmenities.map((item) => (
            <div
              key={item.title}
              className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 transition hover:border-emerald-300/40 hover:bg-white/[0.08]"
            >
              <item.icon className="h-8 w-8 text-emerald-300" />
              <h3 className="mt-4 text-lg font-semibold text-white">
                {item.title}
              </h3>
              <p className="mt-2 text-sm text-slate-200/70">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section
        id="faqs"
        className="mx-auto w-full max-w-5xl rounded-4xl border border-white/10 bg-white/[0.03] px-6 py-16 sm:px-10"
      >
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm uppercase tracking-[0.2em] text-emerald-200/80">
            Have Questions?
          </p>
          <h2 className="mt-4 text-3xl font-semibold text-white sm:text-4xl">
            We&apos;re here to guide every step
          </h2>
        </div>
        <div className="mt-10 space-y-6">
          {faqs.map((faq) => (
            <div
              key={faq.question}
              className="rounded-3xl border border-white/10 bg-slate-900/60 p-6 text-left"
            >
              <p className="text-lg font-semibold text-white">{faq.question}</p>
              <p className="mt-2 text-sm text-slate-200/70">{faq.answer}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="relative mx-auto mt-16 w-full max-w-6xl overflow-hidden rounded-4xl border border-emerald-400/40 bg-emerald-400/10 px-6 py-12 text-center text-white sm:px-10">
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-emerald-500/20 via-transparent to-cyan-500/20" />
        <h2 className="text-3xl font-semibold sm:text-4xl">
          Ready to unlock Bhogapuram&apos;s growth story?
        </h2>
        <p className="mt-4 text-base text-white/80">
          Schedule a personalised presentation, arrange a chauffeured site visit,
          or request a digital brochure right away. Limited plots available in
          this release.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-4">
          <a
            href={phoneHref}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-emerald-700 transition hover:bg-slate-100"
          >
            Call {phoneNumber}
            <Phone className="h-4 w-4" />
          </a>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-white/40 px-6 py-3 text-sm font-semibold text-white transition hover:border-white"
          >
            WhatsApp Consultation
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </section>

      <footer className="mx-auto mt-16 flex w-full max-w-6xl flex-col gap-4 px-6 pb-16 pt-8 text-sm text-slate-400 sm:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-base font-semibold text-white">
            Bhogapuram Gateway
          </p>
          <div className="flex flex-wrap gap-4 text-xs uppercase tracking-[0.2em] text-slate-400">
            <span>VMRDA Approved Layout</span>
            <span>RERA Compliant</span>
            <span>HMDA Standards Infrastructure</span>
          </div>
        </div>
        <p>
          Disclaimer: All project details, approvals, availability, and pricing
          are subject to change without prior notice. Please verify the latest
          information with our authorised sales representatives before making a
          booking.
        </p>
      </footer>

      <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3">
        <a
          href={phoneHref}
          className="inline-flex items-center gap-3 rounded-full bg-emerald-400 px-5 py-3 text-sm font-semibold text-slate-900 shadow-lg shadow-emerald-500/30 transition hover:bg-emerald-300"
        >
          <Phone className="h-4 w-4" />
          Tap to Call
        </a>
        <a
          href={whatsappHref}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-3 rounded-full border border-white/40 bg-white/10 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-cyan-500/20 transition hover:border-emerald-300 hover:bg-white/20"
        >
          <ArrowRight className="h-4 w-4" />
          Chat on WhatsApp
        </a>
      </div>
    </main>
  );
}
