import PageHero from "@/components/PageHero";
import CTABanner from "@/components/CTABanner";
import Reveal from "@/components/Reveal";
import ScrollSection from "@/components/ScrollSection";
import Magnetic from "@/components/Magnetic";
import CountUp from "@/components/CountUp";
import FlowDiagram from "@/components/FlowDiagram";
import Seo from "@/components/Seo";
import { motion } from "framer-motion";
import { Linkedin, ShieldCheck, Server, BadgeCheck, Globe, Eye, Users, KeyRound, Compass, Check, ArrowRight } from "lucide-react";
import { useBooking } from "@/context/BookingContext";
import { ORG, WEBSITE, SITE, breadcrumb, webPage, graph } from "@/lib/seoSchemas";

const ASSET = (p) => `${process.env.PUBLIC_URL || ""}${p}`;

const story = [
  "Most growing businesses pay for SEO and cannot see it. An agency sends a PDF once a month. What changed on the site, and why, stays a mystery.",
  "Then search moved. Buyers now ask ChatGPT, Perplexity and Google's AI Overviews, and those answers name a few brands. Being one of them needs daily work: technical fixes, content, and proof that every claim is true.",
  "We spent years doing that work by hand. So we built the team we wanted: Ragnar, an AI SEO director, and eight AI specialists who work every day, on your server, in a room you can watch.",
];

const belief = "Your SEO team should work where you can see it, on a server you control.";

const mission = "Give every growing business a full SEO team it can watch, correct and own.";

const vision =
  "A ten-person company that is as easy to find, on Google and in AI answers, as a company ten times its size.";

const brief = [
  "Technical SEO fixed two pages Google could not index.",
  "Content Writer drafted the pricing guide. It waits for your approval.",
  "The AEO/GEO Specialist found three questions where AI answers cite a competitor.",
  "Next: the Analyst's weekly report on Friday.",
];

const founders = [
  {
    name: "Imran Shaikh",
    role: "Founder",
    photo: ASSET("/founders/imran.jpeg"),
    alt: "Portrait of Imran Shaikh, Founder of WeHA",
    bio: "Imran is a full-stack marketer and AI systems builder with 8+ years across SEO, paid media, content, analytics and RevOps. He leads product at WeHA and designs how Ragnar and its crew work. An IIM Kozhikode alum (Digital Marketing for Performance and Growth).",
  },
];

const stats = [
  { value: 9, label: "AI roles in the full department" },
  { value: 1, label: "point of contact: Ragnar" },
  { value: 0, label: "client data on our servers" },
  { value: 3, label: "markets: India, US, Canada" },
];

const howWeWork = [
  { icon: ShieldCheck, title: "Honest by design", caption: "Eleven layers stop the crew faking results, inventing numbers or acting on its own." },
  { icon: Server, title: "Your server, your data", caption: "Ragnar installs on infrastructure you control and reads only what you grant." },
  { icon: BadgeCheck, title: "Tested before it ships", caption: "Every specialist passes its own tests before release." },
  { icon: Globe, title: "Our own site first", caption: "Ragnar runs on this website before it runs on yours." },
];

const reasons = [
  { icon: Users, title: "SEO people, not theorists", body: "We did this work for years before we built software for it." },
  { icon: Eye, title: "You see everything", body: "Daily brief, team room, decision log." },
  { icon: BadgeCheck, title: "You approve what matters", body: "Nothing public ships without \"Go Ragnar\"." },
  { icon: KeyRound, title: "You keep your data", body: "It stays on your server, for the whole contract." },
];

export default function About() {
  const { openBooking } = useBooking();
  return (
    <div data-testid="about-page" className="overflow-x-hidden">
      <Seo
        title="About WeHA | The AI Product Company Behind Ragnar"
        description="WeHA is an AI product company in Pune, India. We build Ragnar, an AI SEO director and his crew of specialists that runs on your own server."
        path="/about"
        jsonLd={graph([
          ORG,
          WEBSITE,
          webPage({
            path: "/about",
            name: "About WeHA",
            description:
              "WeHA is an AI product company in Pune, India. We build Ragnar, an AI SEO director and his crew of specialists that runs on your own server.",
            type: "AboutPage",
          }),
          {
            "@type": "Person",
            name: "Imran Shaikh",
            jobTitle: "Founder",
            image: `${SITE}/founders/imran.jpeg`,
            worksFor: { "@id": `${SITE}/#organization` },
          },
          breadcrumb([
            { name: "Home", path: "/" },
            { name: "About", path: "/about" },
          ], "/about"),
        ])}
      />
      <PageHero
        kicker="About"
        title="We build Ragnar."
        italicWord="Nothing else."
        subtitle="WeHA is an AI product company in Pune, India. We build one product: Ragnar, an AI SEO director and his crew of specialists, on your own server."

        ctaSlot={
          <Magnetic>
            <button type="button" onClick={openBooking} className="btn-teal" data-cursor="hover" data-testid="about-hero-cta">
              Join the Ragnar pilot <ArrowRight size={15} />
            </button>
          </Magnetic>
        }
        rightSlot={
          <div className="weha-card p-6 md:p-7" data-testid="about-hero-brief">
            <div className="flex items-center gap-2">
              <span className="grid h-9 w-9 place-items-center rounded-xl" style={{ background: "var(--weha-teal-soft)" }}>
                <Compass size={18} className="text-weha-teal" />
              </span>
              <div>
                <p className="text-sm font-semibold text-weha-text">Ragnar, your AI SEO Director</p>
                <p className="text-xs text-weha-faint">Daily brief · example</p>
              </div>
            </div>
            <ul className="mt-5 space-y-3">
              {brief.map((t) => (
                <li key={t} className="flex gap-3 text-sm text-weha-muted leading-relaxed">
                  <Check size={16} className="mt-0.5 shrink-0 text-weha-teal" /> {t}
                </li>
              ))}
            </ul>
          </div>
        }
      />

      {/* SECTION 1 - OUR STORY */}
      <ScrollSection direction="left">
      <section className="section-glass relative section-solid py-12 md:py-20" data-testid="about-story">
        <div className="max-w-3xl mx-auto px-5 sm:px-8">
          <Reveal>
            <span className="text-xs font-semibold tracking-[0.2em] uppercase text-weha-teal">Why WeHA exists</span>
            <h2 className="weha-display text-4xl md:text-5xl mt-3 text-weha-text leading-tight">
              SEO you can actually see.
            </h2>
          </Reveal>
          <div className="mt-8 space-y-6 text-lg text-weha-muted leading-relaxed">
            {story.map((p, i) => (
              <Reveal key={i} delay={i * 0.06}>
                <p className={i === 0 ? "text-weha-text" : ""}>{p}</p>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.2}>
            <p className="mt-10 weha-display text-2xl md:text-3xl text-weha-text italic leading-snug border-l-[3px] border-weha-teal pl-5">
              {belief}
            </p>
          </Reveal>
        </div>
      </section>
      </ScrollSection>

      {/* SECTION 1.5 - BY THE NUMBERS (animated stats) */}
      <ScrollSection direction="right">
      <section className="section-glass relative py-16 md:py-24 overflow-hidden" style={{ background: "#171614", "--weha-bg": "#171614", "--weha-text": "#f7f6f2" }} data-testid="about-stats">
        <div
          className="absolute inset-0 opacity-[0.5] pointer-events-none"
          style={{ background: "radial-gradient(circle at 20% 30%, rgba(155,128,224,0.28), transparent 55%)" }}
        />
        <div className="relative max-w-7xl mx-auto px-5 sm:px-8">
          <Reveal>
            <span className="text-xs font-semibold tracking-[0.2em] uppercase" style={{ color: "#9b80e0" }}>By the numbers</span>
            <h2 className="weha-display text-3xl md:text-4xl mt-3 text-[#f7f6f2] max-w-2xl leading-snug">
              Facts, not results.
            </h2>
          </Reveal>
          <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-y-10">
            {stats.map((s, i) => (
              <Reveal key={s.label} delay={i * 0.08}>
                <div className={i > 0 ? "md:border-l md:pl-8" : ""} style={i > 0 ? { borderColor: "rgba(155,128,224,0.15)" } : undefined}>
                  <p className="weha-display text-5xl md:text-6xl" style={{ color: "#9b80e0" }}>
                    <CountUp value={s.value} />
                  </p>
                  <p className="mt-3 text-[#c9c5bd] leading-snug">{s.label}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      </ScrollSection>

      {/* SECTION 2 - MISSION & VISION */}
      <ScrollSection direction="right">
      <section className="section-glass py-20 md:py-28 bg-weha-surface border-y border-weha-border" data-testid="about-mission-vision">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid gap-12 md:grid-cols-2 md:gap-16">
          <Reveal>
            <div>
              <span className="text-xs font-semibold tracking-[0.2em] uppercase text-weha-teal">Our mission</span>
              <p className="weha-display text-3xl md:text-4xl mt-4 text-weha-text leading-snug">{mission}</p>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div>
              <span className="text-xs font-semibold tracking-[0.2em] uppercase text-weha-teal">Our vision</span>
              <p className="weha-display text-3xl md:text-4xl mt-4 text-weha-text leading-snug">{vision}</p>
            </div>
          </Reveal>
        </div>
      </section>
      </ScrollSection>

      {/* SECTION 2.5 - HOW WE WORK (animated process) */}
      <ScrollSection direction="left">
      <section className="section-glass relative section-solid py-20 md:py-28" data-testid="about-process">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <Reveal>
            <span className="text-xs font-semibold tracking-[0.2em] uppercase text-weha-teal">How we build Ragnar</span>
            <h2 className="weha-display text-4xl md:text-5xl mt-3 text-weha-text leading-tight">
              Four rules. No shortcuts.
            </h2>
          </Reveal>
          <Reveal delay={0.14}>
            <div className="mt-14">
              <FlowDiagram steps={howWeWork} />
            </div>
          </Reveal>
        </div>
      </section>
      </ScrollSection>

      {/* SECTION 3 - MEET THE FOUNDERS */}
      <ScrollSection direction="left">
      <section className="section-glass relative section-solid py-20 md:py-28" data-testid="about-founders">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <Reveal>
            <span className="text-xs font-semibold tracking-[0.2em] uppercase text-weha-teal">The team</span>
            <h2 className="weha-display text-4xl md:text-5xl mt-3 text-weha-text">Meet the founder.</h2>
          </Reveal>
          <div className="mt-12 grid gap-8 md:grid-cols-2">
            {founders.map((f, i) => (
              <Reveal key={f.name} delay={(i % 2) * 0.1}>
                <motion.article
                  className="weha-card group h-full p-7 md:p-8"
                  data-testid={`founder-card-${i + 1}`}
                  data-cursor="hover"
                  whileHover={{ y: -6 }}
                  transition={{ type: "spring", stiffness: 300, damping: 24 }}
                >
                  <div className="overflow-hidden rounded-2xl border border-weha-border bg-weha-surface aspect-square w-32 md:w-40">
                    <img
                      src={f.photo}
                      alt={f.alt}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                      data-testid={`founder-photo-${i + 1}`}
                    />
                  </div>
                  <div className="mt-6 flex items-center gap-3 flex-wrap">
                    <h3 className="weha-display text-3xl text-weha-text">{f.name}</h3>
                    {f.linkedin && (
                      <Magnetic strength={0.3}>
                        <a
                          href={f.linkedin}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${f.name} on LinkedIn`}
                          data-cursor="hover"
                          data-testid={`founder-linkedin-${i + 1}`}
                          className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-weha-border text-weha-muted transition-colors hover:border-weha-teal hover:text-weha-teal"
                        >
                          <Linkedin size={16} />
                        </a>
                      </Magnetic>
                    )}
                  </div>
                  <p className="mt-1 text-sm uppercase tracking-wider text-weha-teal">{f.role}</p>
                  <p className="mt-4 text-weha-muted leading-relaxed">{f.bio}</p>
                </motion.article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      </ScrollSection>

      {/* SECTION 4 - REASONS TO CHOOSE WEHA (two-column, animated grid) */}
      <ScrollSection direction="left">
      <section className="section-glass relative section-solid py-20 md:py-28" data-testid="about-reasons">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16 lg:items-start">
          {/* Left: intro + CTA (sticks on desktop) */}
          <div className="lg:sticky lg:top-28">
            <Reveal>
              <span className="text-xs font-semibold tracking-[0.2em] uppercase text-weha-teal">Why teams pick WeHA</span>
              <h2 className="weha-display text-4xl md:text-5xl mt-3 text-weha-text leading-[1.05]">
                Why Ragnar{" "}
                <span className="italic text-weha-teal">works this way.</span>
              </h2>
            </Reveal>
            <Reveal delay={0.18}>
              <div className="mt-8">
                <Magnetic>
                  <button
                    type="button"
                    onClick={openBooking}
                    className="btn-teal"
                    data-cursor="hover"
                    data-testid="about-reasons-cta"
                  >
                    Join the Ragnar pilot <ArrowRight size={16} />
                  </button>
                </Magnetic>
              </div>
            </Reveal>
            <Reveal delay={0.26}>
              <div
                className="mt-6 inline-flex items-center gap-3 rounded-full border border-weha-border bg-weha-surface px-4 py-2.5"
                data-testid="about-reasons-trust"
              >
                <BadgeCheck size={18} className="text-weha-teal shrink-0" />
                <span className="text-sm font-medium text-weha-text">
                  In pilot &middot; Runs on your server &middot; You own your data
                </span>
              </div>
            </Reveal>
          </div>

          {/* Right: 2-col animated reason cards */}
          <div className="grid gap-5 sm:grid-cols-2">
            {reasons.map((r, i) => {
              const Icon = r.icon;
              return (
                <Reveal key={r.title} delay={(i % 2) * 0.06}>
                  <motion.div
                    className="weha-card h-full p-6 md:p-7"
                    data-cursor="hover"
                    data-testid={`about-reason-${i + 1}`}
                    whileHover={{ y: -6 }}
                    transition={{ type: "spring", stiffness: 300, damping: 24 }}
                  >
                    <motion.span
                      className="grid h-11 w-11 place-items-center rounded-xl"
                      style={{ background: "var(--weha-teal-soft)" }}
                      whileHover={{ rotate: -8, scale: 1.08 }}
                      transition={{ type: "spring", stiffness: 300, damping: 15 }}
                    >
                      <Icon size={20} className="text-weha-teal" />
                    </motion.span>
                    <h3 className="weha-display text-xl md:text-2xl mt-4 text-weha-text">{r.title}</h3>
                    <p className="mt-2.5 text-sm text-weha-muted leading-relaxed">{r.body}</p>
                  </motion.div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>
      </ScrollSection>

      {/* SECTION 5 - CTA BANNER */}
      <ScrollSection direction="left">
      <CTABanner
        heading="Meet the crew on your own site."
        sub="Join the Ragnar pilot. We are choosing a small number of partners in India, the US and Canada."
        cta="Join the Ragnar pilot"
        testid="about-cta"
      />
      </ScrollSection>
    </div>
  );
}
