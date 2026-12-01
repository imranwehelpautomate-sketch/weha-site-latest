import { useState, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  Plus,
  FileText,
  Bell,
  AlertCircle,
  UserCheck,
  Share2,
  ChevronLeft,
  ChevronRight,
  X,
  ShieldCheck,
  Check,
  Users,
  Search,
  Compass,
  ClipboardList,
  LineChart,
  Wrench,
  Map,
  PenLine,
  Sparkles,
  Megaphone,
  Package,
} from "lucide-react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import Reveal from "@/components/Reveal";
import MaskReveal from "@/components/MaskReveal";
import Magnetic from "@/components/Magnetic";
import ScrollSection from "@/components/ScrollSection";
import FlowDiagram from "@/components/FlowDiagram";
import Seo from "@/components/Seo";
import { EASE } from "@/lib/motion";
import { useBooking } from "@/context/BookingContext";
import { ORG, WEBSITE, breadcrumb, webPage, faqPage, graph } from "@/lib/seoSchemas";

const META_TITLE = "Ragnar, your AI SEO director";
const META_DESCRIPTION =
  "Ragnar is AI SEO software from WeHA: an AI SEO director and eight AI specialists, installed on your own server and trained on your data. In pilot now.";

// Four SEO pains (label = persona + time, then the quote).
const pains = [
  {
    label: "Founder · 11:40 PM",
    quote:
      "We post every week and still don't show up on Google. I asked ChatGPT about our category and it named three competitors, not us.",
  },
  {
    label: "Marketing head · 4:30 PM",
    quote:
      "Our SEO agency sends one PDF a month. I can't see what they did, why they did it, or what changed on the site.",
  },
  {
    label: "Founder · 9:05 AM",
    quote: "An audit found 140 issues on our site. Six months later, most of them are still there.",
  },
  {
    label: "Content lead · 6:15 PM",
    quote: "We write a lot. Nobody can tell me which topics will actually bring customers.",
  },
];

// A day with Ragnar: the one flow shown over the network.
const RAGNAR_FLOW = [
  { icon: Users, title: "Morning standup", caption: "Ragnar and eight specialists compare notes" },
  { icon: Search, title: "Site checked", caption: "Technical SEO finds pages Google can't index" },
  { icon: FileText, title: "Content drafted", caption: "Content Writer drafts in your voice, every fact sourced" },
  { icon: UserCheck, title: "You approve", caption: "Plans, risky changes and anything public. You reply \"Go Ragnar\"" },
  { icon: Share2, title: "The change goes live", caption: "Logged, checked by a re-crawl, and it can be undone" },
  { icon: Bell, title: "Daily brief", caption: "Ragnar reports what changed, in your daily brief" },
];

// Meet the crew: Ragnar and eight specialists, one line each.
const crew = [
  { icon: Compass, title: "Ragnar (SEO Director)", body: "Your one point of contact. Sends the daily brief." },
  { icon: ClipboardList, title: "SEO Manager", body: "Plans each sprint and keeps the team on schedule." },
  { icon: Users, title: "SEO Lead", body: "Reviews the team's work before it reaches you." },
  { icon: LineChart, title: "SEO Analyst", body: "Measures rankings, traffic and results." },
  { icon: Wrench, title: "Technical SEO", body: "Fixes crawl, speed, schema and indexing problems." },
  { icon: Map, title: "Content Strategist", body: "Chooses the topics worth winning." },
  { icon: PenLine, title: "Content Writer", body: "Writes drafts in your voice." },
  { icon: Sparkles, title: "AEO/GEO Specialist", body: "Works on being cited in AI answers." },
  { icon: Megaphone, title: "Distribution Specialist", body: "Gets finished content in front of the right people." },
];

// Who Ragnar is for. Each entry powers a card + an expanded detail view.
const industries = [
  {
    tag: "SaaS",
    title: "SaaS",
    hurts:
      "Competitors own the comparison and \"best tool for\" searches, and AI answers name them.",
    crew: "Comparison pages, technical fixes, AEO work on the questions buyers ask.",
  },
  {
    tag: "Ecommerce",
    title: "Ecommerce and D2C",
    hurts: "Thousands of product and category pages, thin descriptions, crawl waste.",
    crew: "Technical clean-up, schema, category content in your voice.",
  },
  {
    tag: "B2B",
    title: "B2B and professional services",
    hurts: "Long buying cycles, expertise that never reaches the page.",
    crew: "A knowledge base from your own material, content that shows it, reporting tied to leads.",
  },
  {
    tag: "Local",
    title: "Local businesses",
    hurts: "Invisible in the map pack and \"near me\" searches.",
    crew: "The Local SEO add-on, on any package.",
  },
];

// Packages strip.
const packages = [
  { title: "Ragnar Solo", body: "One AI SEO executive for technical SEO, content strategy and writing. Suits smaller sites." },
  { title: "A focused team", body: "Ragnar plus the specialists your site needs most." },
  { title: "The full department", body: "Ragnar and all eight specialists, each doing one job." },
];

// Why Ragnar (dark band) bullets.
const whyRagnar = [
  "Runs on your own server. Your data and conversations stay with you.",
  "Nothing important goes out on its own. Every approval reads \"Go Ragnar\".",
  "Every fact in the knowledge base points back to its source.",
  "Every site change is logged, checked and can be undone.",
  "Numbers come from real data and code, never from a guess.",
  "A team room you can watch, not a monthly PDF.",
];

// Where Ragnar is today.
const roadmap = [
  { title: "Now", body: "Running on our own website." },
  { title: "Next", body: "First outside pilot partners." },
  { title: "Then", body: "General release, with pricing." },
];

// FAQ.
const faqs = [
  {
    q: "What is Ragnar?",
    a: "AI SEO software: an AI director and eight AI specialists, installed on your own server and trained on your data. Ragnar sends you a daily brief. You approve plans, risky changes and anything public.",
  },
  {
    q: "Is this an agency?",
    a: "No. Ragnar is software we license. It runs every day on your server. There is no retainer team behind it doing the work by hand.",
  },
  {
    q: "Is Ragnar a person?",
    a: "No. Ragnar is always an AI, and always says so.",
  },
  {
    q: "Do I need to be technical?",
    a: "No. You read a short brief and approve from your phone. Ragnar handles the technical part.",
  },
  {
    q: "Which websites does it work with?",
    a: "On WordPress, our plugin applies approved changes. Other sites get changes as a Git pull request or through the platform's own connection.",
  },
  {
    q: "Where does my data go?",
    a: "It stays on your server. The crew reads only the data you grant.",
  },
  {
    q: "What does it cost?",
    a: "Pricing comes with general release. Ragnar is in pilot; book a call and ask.",
  },
];

export default function Home() {
  const { openBooking } = useBooking();

  const rotatingWords = [
    "your Google rankings",
    "your AI search visibility",
    "your technical SEO",
    "your content plan",
    "your weekly report",
  ];
  const [wordIndex, setWordIndex] = useState(0);
  const [visible, setVisible] = useState(true);

  // FAQ accordion state.
  const [openFaq, setOpenFaq] = useState(0);

  // "Who Ragnar is for": index of the expanded industry (null = closed).
  const [expandedIndustry, setExpandedIndustry] = useState(null);
  // While the industry modal is open, lock body scroll and close on Escape.
  useEffect(() => {
    if (expandedIndustry === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e) => {
      if (e.key === "Escape") setExpandedIndustry(null);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [expandedIndustry]);

  // "Sound familiar?" slider: horizontal scroll with arrow controls.
  const painsRef = useRef(null);
  const scrollPains = (dir) => {
    const el = painsRef.current;
    if (!el) return;
    const amount = Math.min(el.clientWidth * 0.85, 420);
    el.scrollBy({ left: dir * amount, behavior: "smooth" });
  };

  // Hero to first-section handoff: as the hero scrolls away it lifts + fades,
  // synced with the network camera pulling the viewer inward.
  const heroRef = useRef(null);
  const { scrollYProgress: heroProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroY = useTransform(heroProgress, [0, 1], [0, -80]);
  const heroOpacity = useTransform(heroProgress, [0, 0.75], [1, 0]);
  const cueOpacity = useTransform(heroProgress, [0, 0.2], [1, 0]);

  useEffect(() => {
    const interval = setInterval(() => {
      setVisible(false);
      setTimeout(() => {
        setWordIndex((i) => (i + 1) % rotatingWords.length);
        setVisible(true);
      }, 350);
    }, 2200);
    return () => clearInterval(interval);
  }, []);

  return (
    <div data-testid="home-page" className="overflow-x-hidden">
      <Seo
        title={META_TITLE}
        description={META_DESCRIPTION}
        path="/"
        jsonLd={graph([
          ORG,
          WEBSITE,
          webPage({
            path: "/",
            name: `${META_TITLE} | WeHA`,
            description: META_DESCRIPTION,
          }),
          faqPage(faqs),
          breadcrumb([{ name: "Home", path: "/" }], "/"),
        ])}
      />
      {/* HERO - over the live floating tech network */}
      <section ref={heroRef} className="relative min-h-[88svh] flex items-center pointer-events-none overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "linear-gradient(to right, var(--weha-bg) 0%, var(--weha-bg) 24%, color-mix(in srgb, var(--weha-bg) 55%, transparent) 48%, transparent 76%)",
          }}
        />
        <motion.div
          style={{ y: heroY, opacity: heroOpacity }}
          className="relative max-w-7xl mx-auto px-5 sm:px-8 w-full pt-20 pb-16"
        >
          <div className="max-w-3xl">
            <Reveal>
              <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.2em] uppercase">
                <span className="h-1.5 w-1.5 rounded-full bg-weha-teal animate-pulse flex-shrink-0" />
                <span className="text-weha-teal">Ragnar, by WeHA</span>
                <span
                  className="text-weha-muted normal-case tracking-normal italic font-semibold transition-all duration-300"
                  style={{
                    opacity: visible ? 1 : 0,
                    transform: visible ? "translateY(0px)" : "translateY(6px)",
                  }}
                >
                  {rotatingWords[wordIndex]}
                </span>
              </span>
            </Reveal>
            <Reveal delay={0.02}>
              <Link
                to="/ai-seo-department"
                className="pointer-events-auto mt-4 inline-flex items-center gap-2 rounded-full border border-weha-border px-3 py-1 text-xs font-semibold text-weha-text hover:border-weha-teal hover:text-weha-teal transition-colors"
                data-testid="hero-ai-seo-link"
                data-cursor="hover"
              >
                <span className="rounded-full px-2 py-0.5" style={{ background: "var(--weha-teal-soft)", color: "var(--weha-teal)" }}>New</span>
                In pilot, taking partners <ArrowRight size={13} />
              </Link>
            </Reveal>
            <h1 className="weha-display text-5xl sm:text-7xl lg:text-[5.5rem] mt-6 text-weha-text leading-[1.02]">
              <MaskReveal delay={0.05}>Your SEO team,</MaskReveal>
              <MaskReveal delay={0.13}>on your own server.</MaskReveal>
              <MaskReveal delay={0.21}>
                <span className="italic text-weha-teal">Meet Ragnar.</span>
              </MaskReveal>
            </h1>
            <Reveal delay={0.35}>
              <p className="mt-7 text-lg md:text-xl text-weha-muted max-w-xl leading-relaxed">
                Ragnar is an AI SEO director who leads eight AI specialists. They learn your business
                from your own data, then audit, fix, write and measure every day. You approve what
                matters.
              </p>
            </Reveal>
            <Reveal delay={0.45}>
              <div className="mt-9 flex flex-nowrap items-center gap-3 sm:gap-5 pointer-events-auto">
                <Magnetic>
                  <button type="button" onClick={openBooking} className="btn-teal max-sm:!px-4 max-sm:!text-sm" data-testid="hero-primary-cta" data-cursor="hover">
                    Join the Ragnar pilot <ArrowRight size={16} />
                  </button>
                </Magnetic>
                <Magnetic strength={0.3}>
                  <Link to="/ai-seo-department" className="btn-ghost max-sm:!text-sm whitespace-nowrap" data-testid="hero-secondary-cta" data-cursor="hover">
                    See how Ragnar works <ArrowRight size={15} />
                  </Link>
                </Magnetic>
              </div>
            </Reveal>
          </div>
        </motion.div>
        <motion.div
          style={{ opacity: cueOpacity }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 pointer-events-none"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.1, duration: 1 }}
          >
            <span className="scroll-cue" />
          </motion.div>
        </motion.div>
      </section>

      {/* STRIP UNDER HERO - where Ragnar gets you found (names, not logos) */}
      <section
        aria-label="Found on Google. Cited in AI answers."
        data-testid="found-strip"
        className="relative border-y border-weha-border bg-weha-surface/70 backdrop-blur-sm py-7 md:py-9 overflow-hidden"
      >
        <p className="text-center text-[0.7rem] md:text-xs font-semibold tracking-[0.22em] uppercase text-weha-faint mb-5">
          Found on Google. Cited in AI answers.
        </p>
        <p className="max-w-7xl mx-auto px-5 sm:px-8 flex flex-wrap justify-center gap-x-7 gap-y-2 text-sm md:text-[0.95rem] font-medium text-weha-muted">
          {["Google Search", "Google AI Overviews", "ChatGPT", "Perplexity", "Gemini", "Claude"].map((n) => (
            <span key={n} className="whitespace-nowrap">{n}</span>
          ))}
        </p>
      </section>

      {/* SECTION 2b · RAGNAR - the daily brief */}
      <section className="section-solid relative py-24 md:py-32" data-testid="section-ai-seo">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid gap-12 lg:grid-cols-[1.1fr_1fr] items-center">
          <div>
            <Reveal>
              <span className="text-xs font-semibold tracking-[0.2em] uppercase text-weha-teal">Ragnar, by WeHA</span>
              <h2 className="weha-display text-4xl md:text-5xl mt-3 text-weha-text">
                A whole SEO team. <span className="italic text-weha-teal">On your own server.</span>
              </h2>
            </Reveal>
            <Reveal delay={0.08}>
              <p className="mt-5 text-weha-muted max-w-xl leading-relaxed">
                Ragnar is an AI SEO director, your one point of contact, leading eight AI specialists.
                Trained on your own data, they audit, fix, write and measure every day. Your approver
                signs off on plans, risky changes and anything public.
              </p>
            </Reveal>
            <Reveal delay={0.12}>
              <ul className="mt-7 space-y-3">
                {[
                  "A daily brief from Ragnar, plus weekly and monthly meetings",
                  "A team room you can watch and a knowledge base you can correct",
                  "Every site change logged, and it can be undone",
                  "For businesses in India, the United States and Canada",
                ].map((x) => (
                  <li key={x} className="flex gap-3 text-weha-muted leading-relaxed">
                    <Check size={18} className="mt-0.5 shrink-0 text-weha-teal" /> {x}
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={0.16}>
              <div className="mt-9">
                <Magnetic>
                  <Link to="/ai-seo-department" className="btn-teal" data-cursor="hover" data-testid="home-ai-seo-cta">
                    Meet Ragnar <ArrowRight size={15} />
                  </Link>
                </Magnetic>
              </div>
            </Reveal>
          </div>
          <Reveal delay={0.1}>
            <div className="weha-card p-6 md:p-7">
              <p className="text-sm font-semibold text-weha-text">Ragnar, your AI SEO Director</p>
              <p className="text-xs text-weha-faint">Daily brief · example</p>
              <ul className="mt-5 space-y-3">
                {[
                  "Technical SEO fixed two pages Google could not index.",
                  "Content Writer drafted the pricing guide. It waits for your approval.",
                  "The AEO/GEO Specialist found three questions where AI answers cite a competitor.",
                  "Next: the Analyst's weekly report on Friday.",
                ].map((x) => (
                  <li key={x} className="flex gap-3 text-sm text-weha-muted leading-relaxed">
                    <Check size={16} className="mt-0.5 shrink-0 text-weha-teal" /> {x}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      {/* SECTION 3 · PAINS - glass cards floating over the network */}
      <ScrollSection direction="left" settle depth={0.25} intensity={0.4}>
      <section className="relative section-glass py-24 md:py-32" data-testid="section-pains">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <Reveal>
            <div className="flex items-end justify-between gap-4">
              <h2 className="weha-display text-4xl md:text-6xl text-weha-text">Sound familiar?</h2>
              <div className="hidden sm:flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  aria-label="Previous"
                  onClick={() => scrollPains(-1)}
                  className="inline-flex items-center justify-center h-11 w-11 rounded-full border border-weha-border text-weha-text hover:border-weha-teal hover:text-weha-teal transition-colors"
                  data-cursor="hover"
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  type="button"
                  aria-label="Next"
                  onClick={() => scrollPains(1)}
                  className="inline-flex items-center justify-center h-11 w-11 rounded-full border border-weha-border text-weha-text hover:border-weha-teal hover:text-weha-teal transition-colors"
                  data-cursor="hover"
                >
                  <ChevronRight size={18} />
                </button>
              </div>
            </div>
          </Reveal>
          <div
            ref={painsRef}
            className="mt-12 flex gap-6 overflow-x-auto hide-scrollbar snap-x snap-mandatory -mx-5 px-5 sm:-mx-8 sm:px-8 pb-2"
          >
            {pains.map((p, i) => (
              <div
                key={i}
                className="snap-start shrink-0 w-[82vw] sm:w-[340px] md:w-[360px]"
              >
                <Reveal delay={(i % 3) * 0.08} className="h-full">
                  <div className="glass rounded-2xl p-7 h-full" data-cursor="hover">
                    <span className="text-xs uppercase tracking-[0.2em] text-weha-faint">{p.label}</span>
                    <p className="mt-4 text-lg leading-relaxed text-weha-text">&ldquo;{p.quote}&rdquo;</p>
                  </div>
                </Reveal>
              </div>
            ))}
          </div>
          <Reveal delay={0.1}>
            <p className="mt-12 weha-display text-2xl md:text-4xl text-weha-text max-w-3xl leading-snug">
              These are the jobs{" "}
              <span className="italic text-weha-teal">Ragnar's crew does first.</span>
            </p>
          </Reveal>
        </div>
      </section>
      </ScrollSection>

      {/* SECTION 5 · A DAY WITH RAGNAR - the flow, over the network */}
      <ScrollSection direction="left" settle depth={0.7} intensity={0.5}>
      <section className="relative section-glass py-24 md:py-32" data-testid="section-flow">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <Reveal>
            <span className="text-xs font-semibold tracking-[0.2em] uppercase text-weha-teal">See it work</span>
            <h2 className="weha-display text-4xl md:text-5xl mt-3 text-weha-text">A day with Ragnar.</h2>
          </Reveal>
          <div className="mt-14 md:mt-16">
            <FlowDiagram steps={RAGNAR_FLOW} replayKey="ragnar" />
          </div>
        </div>
      </section>
      </ScrollSection>

      {/* SECTION 6 · MEET THE CREW */}
      <ScrollSection direction="left" settle depth={0.5} intensity={0.45}>
      <section className="section-glass relative section-surface border-y border-weha-border py-24 md:py-32" data-testid="section-crew">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <Reveal>
            <span className="text-xs font-semibold tracking-[0.2em] uppercase text-weha-teal">Meet the crew</span>
            <h2 className="weha-display text-4xl md:text-5xl mt-3 text-weha-text">Eight specialists. One director.</h2>
          </Reveal>
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {crew.map((c, i) => {
              const Icon = c.icon;
              return (
                <Reveal key={c.title} delay={(i % 3) * 0.06}>
                  <Link
                    to="/ai-seo-department#crew"
                    className="weha-card h-full p-6 flex items-start gap-4"
                    data-cursor="hover"
                    data-testid={`home-crew-${i + 1}`}
                  >
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl" style={{ background: "var(--weha-teal-soft)" }}>
                      <Icon size={20} className="text-weha-teal" />
                    </span>
                    <span>
                      <span className="block weha-display text-xl text-weha-text">{c.title}</span>
                      <span className="block mt-1 text-sm text-weha-muted leading-relaxed">{c.body}</span>
                    </span>
                  </Link>
                </Reveal>
              );
            })}
          </div>
          <Reveal delay={0.1}>
            <p className="mt-10 text-weha-muted max-w-2xl leading-relaxed">
              Ragnar Solo: for smaller sites, one AI SEO executive covers the whole job.
            </p>
          </Reveal>
        </div>
      </section>
      </ScrollSection>

      {/* SECTION 8 · WHO RAGNAR IS FOR */}
      <ScrollSection direction="right" settle depth={0} intensity={0.35}>
      <section className="section-glass relative section-surface border-y border-weha-border py-24 md:py-32" data-testid="section-who">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <Reveal>
            <span className="text-xs font-semibold tracking-[0.2em] uppercase text-weha-teal">Who Ragnar is for</span>
            <h2 className="weha-display text-4xl md:text-5xl mt-3 text-weha-text">For businesses whose website brings in customers.</h2>
          </Reveal>

          {/* Grid of industry cards. Clicking a card opens a centered modal
              that grows into view over a dimmed page. */}
          <div className="mt-12">
            <div className="flex md:grid md:grid-cols-2 gap-5 overflow-x-auto md:overflow-visible hide-scrollbar -mx-5 px-5 md:mx-0 md:px-0">
              {industries.map((v, i) => (
                <Reveal key={v.title} delay={(i % 2) * 0.06}>
                  <motion.div
                    onClick={() => setExpandedIndustry(i)}
                    className="weha-card p-7 min-w-[78vw] sm:min-w-[340px] md:min-w-0 h-full flex flex-col cursor-pointer"
                    data-cursor="hover"
                    whileHover={{ y: -6 }}
                    transition={{ type: "spring", stiffness: 300, damping: 24 }}
                    data-testid={`industry-card-${i}`}
                  >
                    <span
                      className="self-start inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold tracking-wide"
                      style={{ background: "var(--weha-teal-soft)", color: "var(--weha-teal)" }}
                    >
                      {v.tag}
                    </span>
                    <h3 className="weha-display text-2xl mt-4 text-weha-text">{v.title}</h3>
                    <p className="mt-4 text-weha-muted leading-relaxed flex-1">{v.hurts}</p>
                    <div className="mt-6">
                      <span className="btn-ghost" data-cursor="hover" data-testid={`industry-expand-${i}`}>
                        Expand <Plus size={15} />
                      </span>
                    </div>
                  </motion.div>
                </Reveal>
              ))}
            </div>

            <div className="mt-6 rounded-2xl border border-dashed border-weha-border p-6 md:p-7">
              <p className="text-weha-muted leading-relaxed max-w-2xl">
                India, the United States and Canada. English only.
              </p>
            </div>
          </div>

          {/* Centered, viewport-fixed modal (portaled outside the transformed
              section so it always sits dead-center, no scrolling needed). */}
          {createPortal(
            <AnimatePresence>
              {expandedIndustry !== null && [
                <motion.div
                  key="who-backdrop"
                  className="fixed inset-0 z-[120] backdrop-blur-sm"
                  style={{ background: "color-mix(in srgb, var(--weha-bg) 74%, transparent)" }}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0, transition: { duration: 0.2, ease: EASE } }}
                  transition={{ duration: 0.35, ease: EASE }}
                  onClick={() => setExpandedIndustry(null)}
                />,
                <motion.div
                  key="who-panel-wrap"
                  className="fixed inset-0 z-[130] flex items-center justify-center p-4 sm:p-6 pointer-events-none"
                  initial={{ opacity: 0, scale: 0.8, y: 28 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9, y: 12, transition: { duration: 0.28, ease: EASE } }}
                  transition={{ duration: 0.55, ease: EASE }}
                >
                  <div
                    className="weha-card w-full max-w-4xl max-h-[88vh] overflow-y-auto p-7 md:p-10 pointer-events-auto shadow-2xl"
                    data-testid="industry-detail"
                    onClick={(e) => e.stopPropagation()}
                  >
                    {/* header */}
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <span
                          className="inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold tracking-wide"
                          style={{ background: "var(--weha-teal-soft)", color: "var(--weha-teal)" }}
                        >
                          {industries[expandedIndustry].tag}
                        </span>
                        <h3 className="weha-display text-3xl md:text-4xl mt-4 text-weha-text">
                          {industries[expandedIndustry].title}
                        </h3>
                      </div>
                      <button
                        type="button"
                        onClick={() => setExpandedIndustry(null)}
                        aria-label="Close"
                        className="shrink-0 inline-flex items-center gap-2 rounded-full border border-weha-border px-4 py-2 text-sm text-weha-muted hover:text-weha-text hover:border-weha-teal transition-colors"
                        data-cursor="hover"
                        data-testid="industry-detail-close"
                      >
                        <X size={16} /> Close
                      </button>
                    </div>

                    <div className="mt-8 grid gap-9 md:gap-10 md:grid-cols-2">
                      {/* What hurts */}
                      <div>
                        <div className="flex items-center gap-2.5">
                          <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg" style={{ background: "var(--weha-teal-soft)", color: "var(--weha-teal)" }}>
                            <AlertCircle size={16} />
                          </span>
                          <h4 className="text-xs font-semibold tracking-[0.18em] uppercase text-weha-faint">What hurts</h4>
                        </div>
                        <p className="mt-4 text-weha-muted leading-relaxed">{industries[expandedIndustry].hurts}</p>
                      </div>

                      {/* What the crew does */}
                      <div>
                        <div className="flex items-center gap-2.5">
                          <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg" style={{ background: "var(--weha-teal-soft)", color: "var(--weha-teal)" }}>
                            <Users size={16} />
                          </span>
                          <h4 className="text-xs font-semibold tracking-[0.18em] uppercase text-weha-faint">What the crew does</h4>
                        </div>
                        <p className="mt-4 text-weha-muted leading-relaxed">{industries[expandedIndustry].crew}</p>

                        <div className="mt-7">
                          <Magnetic>
                            <button
                              type="button"
                              onClick={() => {
                                setExpandedIndustry(null);
                                openBooking();
                              }}
                              className="btn-teal"
                              data-cursor="hover"
                              data-testid="industry-book-pilot"
                            >
                              Join the Ragnar pilot <ArrowRight size={15} />
                            </button>
                          </Magnetic>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>,
              ]}
            </AnimatePresence>,
            document.body
          )}
        </div>
      </section>
      </ScrollSection>

      {/* SECTION 9 · PACKAGES */}
      <ScrollSection direction="left" settle depth={0.6} intensity={0.45}>
      <section className="section-solid relative py-24 md:py-32" data-testid="section-packages">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <Reveal>
            <span className="text-xs font-semibold tracking-[0.2em] uppercase text-weha-teal">Packages</span>
            <h2 className="weha-display text-4xl md:text-5xl mt-3 text-weha-text">Three ways to install.</h2>
          </Reveal>
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {packages.map((k, i) => (
              <Reveal key={k.title} delay={i * 0.08}>
                <div className="weha-card p-7 h-full flex flex-col" data-cursor="hover">
                  <h3 className="weha-display text-2xl text-weha-text">{k.title}</h3>
                  <p className="mt-3 text-weha-muted leading-relaxed flex-1">{k.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.1}>
            <p className="mt-10 flex gap-3 text-sm text-weha-muted max-w-3xl leading-relaxed">
              <Package size={16} className="mt-0.5 shrink-0 text-weha-teal" />
              Add Local SEO to any package. Pricing comes with general release.
            </p>
          </Reveal>
        </div>
      </section>
      </ScrollSection>

      {/* SECTION 10 · WHY RAGNAR - dark moment (strongest entrance) */}
      <ScrollSection direction="right" settle depth={1} intensity={0.6}>
      <section className="section-glass relative py-12 md:py-16 overflow-hidden" style={{ background: "#171614", "--weha-bg": "#171614", "--weha-text": "#f7f6f2" }}>
        <div
          className="absolute inset-0 opacity-[0.6]"
          style={{ background: "radial-gradient(circle at 78% 42%, rgba(155,128,224,0.32), transparent 55%)" }}
        />
        <div className="relative max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid gap-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20 lg:items-center">
            {/* LEFT: message */}
            <div>
              <Reveal>
                <span className="text-xs font-semibold tracking-[0.24em] uppercase" style={{ color: "#9b80e0" }}>
                  Why Ragnar
                </span>
                <h2 className="weha-display text-4xl md:text-5xl mt-3 text-[#f7f6f2] leading-[1.04]">
                  Built to be trusted{" "}
                  <span className="italic" style={{ color: "#9b80e0" }}>with your website.</span>
                </h2>
              </Reveal>
              <Reveal delay={0.18}>
                <ul className="mt-6 grid gap-x-8 gap-y-3.5 sm:grid-cols-2">
                  {whyRagnar.map((t, i) => (
                    <li key={i} className="flex gap-3">
                      <span
                        className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-lg mt-0.5"
                        style={{ background: "rgba(155,128,224,0.16)", color: "#9b80e0" }}
                      >
                        <Check size={14} />
                      </span>
                      <span className="text-[0.95rem] text-[#e9e6df] leading-snug">{t}</span>
                    </li>
                  ))}
                </ul>
              </Reveal>
              <Reveal delay={0.26}>
                <div className="mt-6">
                  <Magnetic>
                    <button
                      type="button"
                      onClick={openBooking}
                      className="btn-teal"
                      data-cursor="hover"
                      data-testid="whyweha-cta"
                    >
                      Join the Ragnar pilot <ArrowRight size={16} />
                    </button>
                  </Magnetic>
                </div>
              </Reveal>
            </div>

            {/* RIGHT: circular guarantee visual */}
            <Reveal delay={0.2}>
              <div className="relative mx-auto aspect-square w-full max-w-[360px]">
                {/* soft glow */}
                <div className="absolute inset-0 rounded-full" style={{ background: "radial-gradient(circle, rgba(155,128,224,0.22), transparent 62%)" }} />
                {/* concentric rings */}
                <div className="absolute inset-0 rounded-full border" style={{ borderColor: "rgba(155,128,224,0.16)" }} />
                <div className="absolute inset-[9%] rounded-full border" style={{ borderColor: "rgba(155,128,224,0.22)" }} />
                {/* rotating dashed ring + orbiting dot */}
                <motion.div
                  className="absolute inset-[4%] rounded-full"
                  style={{ border: "1px dashed rgba(155,128,224,0.35)" }}
                  animate={{ rotate: 360 }}
                  transition={{ duration: 44, repeat: Infinity, ease: "linear" }}
                />
                <motion.div
                  className="absolute inset-[4%]"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                >
                  <span
                    className="absolute left-1/2 top-0 h-2.5 w-2.5 -translate-x-1/2 rounded-full"
                    style={{ background: "#9b80e0", boxShadow: "0 0 14px rgba(155,128,224,0.9)" }}
                  />
                </motion.div>
                {/* center medallion */}
                <div
                  className="absolute inset-[19%] rounded-full flex flex-col items-center justify-center text-center px-7"
                  style={{
                    background: "radial-gradient(circle at 50% 35%, rgba(155,128,224,0.16), rgba(23,22,20,0.72))",
                    border: "1px solid rgba(155,128,224,0.28)",
                    backdropFilter: "blur(2px)",
                  }}
                >
                  <span
                    className="inline-flex h-12 w-12 items-center justify-center rounded-2xl"
                    style={{ background: "rgba(155,128,224,0.18)", color: "#9b80e0" }}
                  >
                    <ShieldCheck size={26} />
                  </span>
                  <p className="weha-display text-2xl md:text-[1.7rem] mt-4 text-[#f7f6f2] leading-tight">
                    Your server.
                  </p>
                  <p className="weha-display text-2xl md:text-[1.7rem] italic leading-tight" style={{ color: "#9b80e0" }}>
                    Your data.
                  </p>
                  <span className="mt-1 h-px w-10" style={{ background: "rgba(155,128,224,0.4)" }} />
                  <p className="mt-1 text-sm text-[#c9c5bd] leading-snug">
                    Your data and conversations stay with you.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
      </ScrollSection>

      {/* SECTION 10b · WHERE RAGNAR IS TODAY */}
      <ScrollSection direction="left" settle depth={0.5} intensity={0.45}>
      <section className="section-glass relative section-surface border-y border-weha-border py-24 md:py-32" data-testid="section-roadmap">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <Reveal>
            <span className="text-xs font-semibold tracking-[0.2em] uppercase text-weha-teal">Roadmap</span>
            <h2 className="weha-display text-4xl md:text-5xl mt-3 text-weha-text">Where Ragnar is today.</h2>
          </Reveal>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {roadmap.map((k, i) => (
              <Reveal key={k.title} delay={(i % 3) * 0.06}>
                <div className="weha-card h-full p-7" data-cursor="hover">
                  <span className="text-xs font-semibold tracking-[0.2em] uppercase text-weha-teal">{k.title}</span>
                  <p className="mt-3 text-weha-muted leading-relaxed">{k.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      </ScrollSection>

      {/* SECTION 11 · FAQ */}
      <ScrollSection direction="left" settle depth={0} intensity={0.3}>
      <section className="section-solid relative py-24 md:py-32" data-testid="section-faq">
        <div className="max-w-3xl mx-auto px-5 sm:px-8">
          <Reveal>
            <span className="text-xs font-semibold tracking-[0.2em] uppercase text-weha-teal">Straight answers</span>
            <h2 className="weha-display text-4xl md:text-5xl mt-3 text-weha-text">The questions everyone actually asks.</h2>
          </Reveal>
          <div className="mt-12">
            {faqs.map((item, i) => {
              const open = openFaq === i;
              return (
                <div key={i} className="border-b border-weha-border">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(open ? -1 : i)}
                    aria-expanded={open}
                    data-cursor="hover"
                    className="w-full flex items-center justify-between gap-6 py-6 text-left focus-visible:outline-none focus-visible:shadow-[0_0_0_3px_var(--weha-teal-soft)] rounded-lg"
                  >
                    <span className="weha-display text-xl md:text-2xl text-weha-text">{item.q}</span>
                    <Plus
                      size={22}
                      className="shrink-0 text-weha-teal"
                      style={{
                        transform: open ? "rotate(45deg)" : "rotate(0deg)",
                        transition: "transform 0.25s cubic-bezier(0.22,1,0.36,1)",
                      }}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {open && (
                      <motion.div
                        key="answer"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: EASE }}
                        style={{ overflow: "hidden" }}
                      >
                        <p className="pb-6 pr-8 text-weha-muted leading-relaxed">{item.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>
      </ScrollSection>

      {/* SECTION 12 · CTA BANNER */}
      <ScrollSection direction="right" settle depth={0.35} intensity={0.45}>
      <section className="section-glass section-solid px-5 sm:px-8 pb-24">
        <div className="max-w-7xl mx-auto rounded-3xl px-8 py-16 md:px-16 md:py-24 relative overflow-hidden" style={{ background: "var(--weha-teal)" }}>
          <Reveal>
            <h2 className="weha-display text-4xl md:text-6xl text-white max-w-3xl leading-[1.05]">
              Want an AI SEO director on your server?
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 text-white/85 text-lg max-w-2xl leading-relaxed">
              Apply for a pilot place. We will tell you if it fits, and what Ragnar would work on first.
            </p>
          </Reveal>
          <Reveal delay={0.18}>
            <Magnetic>
              <button
                type="button"
                onClick={openBooking}
                data-testid="home-banner-cta"
                data-cursor="hover"
                className="mt-9 inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 font-medium text-[var(--weha-teal)] transition-transform hover:-translate-y-0.5"
              >
                Join the Ragnar pilot <ArrowUpRight size={17} />
              </button>
            </Magnetic>
          </Reveal>
        </div>
      </section>
      </ScrollSection>
    </div>
  );
}
