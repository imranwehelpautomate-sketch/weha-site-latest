import {
  ArrowRight,
  Compass,
  ClipboardList,
  Users,
  LineChart,
  Wrench,
  Map,
  PenLine,
  Sparkles,
  Megaphone,
  Server,
  ShieldCheck,
  FileCheck,
  BadgeCheck,
  Check,
  Sunrise,
  CalendarDays,
  MessageCircle,
  Eye,
  Scale,
  BookOpen,
  Lightbulb,
  Undo2,
  Package,
} from "lucide-react";
import PageHero from "@/components/PageHero";
import CTABanner from "@/components/CTABanner";
import Reveal from "@/components/Reveal";
import ScrollSection from "@/components/ScrollSection";
import Magnetic from "@/components/Magnetic";
import Seo from "@/components/Seo";
import { useBooking } from "@/context/BookingContext";
import { ORG, WEBSITE, SITE, breadcrumb, webPage, graph } from "@/lib/seoSchemas";

/* ------------------------------------------------------------------ *
 * Section 2: the team. The Director is the only one who talks to you.
 * ------------------------------------------------------------------ */
const team = [
  { icon: Compass, title: "SEO Director (Ragnar)", body: "An AI, and your one point of contact. Sends the daily brief, runs the weekly and monthly meetings, and never goes silent." },
  { icon: ClipboardList, title: "SEO Manager", body: "Plans each sprint and keeps the team on schedule." },
  { icon: Users, title: "SEO Lead", body: "Reviews the team's work before anything reaches you." },
  { icon: LineChart, title: "SEO Analyst", body: "Measures rankings, traffic and results, and reports only what the evidence shows." },
  { icon: Wrench, title: "Technical SEO", body: "Finds and fixes crawl, speed, schema and indexing problems on your site." },
  { icon: Map, title: "Content Strategist", body: "Chooses the topics worth winning and plans the content around them." },
  { icon: PenLine, title: "Content Writer", body: "Writes drafts in your voice, from your own knowledge base." },
  { icon: Sparkles, title: "AEO/GEO Specialist", body: "Works on being cited in AI answers: ChatGPT, Perplexity, Gemini and Google's AI Overviews." },
  { icon: Megaphone, title: "Distribution Specialist", body: "Gets finished content in front of the right people on your own channels." },
];

/* ------------------------------------------------------------------ *
 * Section 3: why it is safe to hand over.
 * ------------------------------------------------------------------ */
const guarantees = [
  { icon: Server, title: "Runs on your own server", body: "Ragnar installs on infrastructure you control. Your data and conversations stay with you." },
  { icon: ShieldCheck, title: "You approve what matters", body: "Plans, risky site changes and anything public wait for your named approver, and every approval reads \"Go Ragnar\". Nothing important goes out on its own." },
  { icon: FileCheck, title: "Every fact has a source", body: "The knowledge base is built from your own material, and every fact in it points back to where it came from." },
  { icon: BadgeCheck, title: "Reads only what you grant", body: "Agents see only the data you give them access to. Nothing more." },
];

/* ------------------------------------------------------------------ *
 * Section 3b: how the department works with you, day to day.
 * ------------------------------------------------------------------ */
const rhythm = [
  { icon: Sunrise, title: "Daily standup, then your brief", body: "The team meets every morning. Then Ragnar sends you a short brief: what was done, what waits for you, what is next." },
  { icon: CalendarDays, title: "Weekly and monthly meetings", body: "A weekly review of progress and a monthly look at results and the plan, led by Ragnar." },
  { icon: MessageCircle, title: "Reach Ragnar any time", body: "Ask a question or change a priority whenever you like. Ragnar answers and passes it to the team." },
];

const openBook = [
  { icon: Eye, title: "A team room you can watch", body: "Every conversation between the specialists is recorded and visible to you, failures included." },
  { icon: Scale, title: "Debates, settled in writing", body: "When specialists disagree, the Manager runs a fair debate and records the decision and the reasons in a decision log." },
  { icon: BookOpen, title: "A knowledge base you can correct", body: "See every fact the team knows about your business, where it came from, and fix anything that is wrong." },
  { icon: Lightbulb, title: "What we learned, every week", body: "A weekly note on what the team learned about your market, your customers and what worked." },
  { icon: Undo2, title: "Every site change can be undone", body: "On WordPress, the Ragnar plugin applies approved changes, logs each one and can undo it. On other sites, changes arrive as a Git pull request or through your platform's connection. A re-crawl confirms each change went live." },
];

const packages = [
  { tag: "A", title: "Ragnar Solo", body: "One AI SEO Executive who covers technical SEO, content strategy and writing. Suits smaller sites." },
  { tag: "B", title: "The full department", body: "Ragnar and all eight specialists, each doing one job." },
  { tag: "C", title: "A focused team", body: "Ragnar plus the specialists your site needs most. The rest of the team covers any role you leave out." },
];

const roadmap = [
  { title: "Now", body: "Pilot on our own website." },
  { title: "Next", body: "First outside pilot partners." },
  { title: "Then", body: "General release, with pricing." },
];

const steps = [
  { n: "01", title: "Ragnar learns your business", body: "Ragnar builds its knowledge base from your site, documents and data, with a source for every fact." },
  { n: "02", title: "The crew starts work", body: "Ragnar agrees the plan with you. The team audits, fixes, writes and measures, and you approve the changes that matter." },
  { n: "03", title: "You see everything", body: "A daily brief from Ragnar and a dashboard showing what the team did, what changed and what is next." },
];

export default function AISeoDepartment() {
  const { openBooking } = useBooking();

  return (
    <div data-testid="ai-seo-department-page" className="overflow-x-hidden">
      <Seo
        title="Ragnar, by WeHA | AI SEO Software on Your Server"
        description="Ragnar is AI SEO software from WeHA: an AI SEO director and eight AI specialists that install on your own server and run every day. In pilot now."
        path="/ai-seo-department"
        jsonLd={graph([
          ORG,
          WEBSITE,
          webPage({
            path: "/ai-seo-department",
            name: "Ragnar, by WeHA | AI SEO Software on Your Server",
            description:
              "Ragnar is AI SEO software from WeHA: an AI SEO director and eight AI specialists, installed on your own server and trained on your own data.",
          }),
          {
            "@type": "SoftwareApplication",
            "@id": `${SITE}/ai-seo-department#service`,
            name: "Ragnar, by WeHA",
            applicationCategory: "BusinessApplication",
            operatingSystem: "Runs on the customer's own server",
            publisher: { "@id": `${SITE}/#organization` },
            description:
              "AI SEO software: an AI SEO director and eight AI specialists that run on the client's own server, are trained on the client's own data, and ask the client's approver before plans, risky changes and public content.",
            areaServed: ["India", "United States", "Canada"],
            url: `${SITE}/ai-seo-department`,
          },
          breadcrumb([
            { name: "Home", path: "/" },
            { name: "Ragnar, by WeHA", path: "/ai-seo-department" },
          ], "/ai-seo-department"),
        ])}
      />

      {/* HERO */}
      <PageHero
        kicker="Ragnar, by WeHA · in pilot, taking partners"
        title="An AI SEO director."
        italicWord="On your own server."
        subtitle="Ragnar is software we build and license. It installs on your server and runs every day: Ragnar leads eight AI specialists, all trained on your own data. It is not an agency retainer. You approve what matters."

        ctaSlot={
          <div className="flex flex-wrap gap-3">
            <Magnetic>
              <button type="button" onClick={openBooking} className="btn-teal" data-cursor="hover" data-testid="seo-hero-cta">
                Apply for a pilot place <ArrowRight size={15} />
              </button>
            </Magnetic>
            <button
              type="button"
              onClick={() => document.getElementById("daily-brief")?.scrollIntoView({ behavior: "smooth", block: "center" })}
              className="btn-ghost"
              data-cursor="hover"
              data-testid="seo-hero-brief"
            >
              Read the daily brief <ArrowRight size={15} />
            </button>
          </div>
        }
        rightSlot={
          <div id="daily-brief" className="weha-card p-6 md:p-7">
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
              {[
                "Technical SEO fixed two pages Google could not index.",
                "Content Writer drafted the pricing guide. It waits for your approval.",
                "The AEO/GEO Specialist found three questions where AI answers cite a competitor.",
                "Next: the Analyst's weekly report on Friday.",
              ].map((t) => (
                <li key={t} className="flex gap-3 text-sm text-weha-muted leading-relaxed">
                  <Check size={16} className="mt-0.5 shrink-0 text-weha-teal" /> {t}
                </li>
              ))}
            </ul>
          </div>
        }
      />

      {/* ROADMAP + WHO BUILDS */}
      <ScrollSection direction="left" settle depth={0.5} intensity={0.45}>
        <section className="section-glass relative section-surface border-y border-weha-border py-24 md:py-32" data-testid="seo-roadmap">
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <Reveal>
              <span className="text-xs font-semibold tracking-[0.2em] uppercase text-weha-teal">Roadmap</span>
              <h2 className="weha-display text-3xl md:text-5xl mt-3 text-weha-text max-w-3xl">
                Where Ragnar is today.
              </h2>
            </Reveal>
            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {roadmap.map((k, i) => (
                <Reveal key={k.title} delay={(i % 3) * 0.06}>
                  <div className="weha-card h-full p-7" data-cursor="hover">
                    <span className="text-xs font-semibold tracking-[0.2em] uppercase text-weha-teal">{k.title}</span>
                    <p className="mt-3 text-sm text-weha-muted leading-relaxed">{k.body}</p>
                  </div>
                </Reveal>
              ))}
            </div>
            <Reveal delay={0.1}>
              <div className="mt-12 weha-card p-7 max-w-3xl" data-testid="seo-builder">
                <span className="text-xs font-semibold tracking-[0.2em] uppercase text-weha-teal">Who builds Ragnar</span>
                <p className="mt-3 text-sm text-weha-muted leading-relaxed">
                  WeHA is an AI product company in Pune, India, founded by Imran Shaikh. Ragnar is what we
                  build.
                </p>
              </div>
            </Reveal>
          </div>
        </section>
      </ScrollSection>

      {/* SECTION 2 · THE TEAM */}
      <ScrollSection direction="left" settle depth={0.5} intensity={0.45}>
        <section id="crew" className="section-glass relative section-surface border-y border-weha-border py-24 md:py-32" data-testid="seo-team">
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <Reveal>
              <span className="text-xs font-semibold tracking-[0.2em] uppercase text-weha-teal">Meet the crew</span>
              <h2 className="weha-display text-3xl md:text-5xl mt-3 text-weha-text max-w-3xl">
                Eight specialists. One director.
              </h2>
            </Reveal>
            <Reveal delay={0.08}>
              <p className="mt-5 text-weha-muted max-w-2xl leading-relaxed">
                Each role does one job well, like a real SEO team. Only Ragnar, the AI Director, talks to you. For
                smaller sites, Ragnar Solo, one AI SEO executive, covers the whole job instead.
              </p>
            </Reveal>
            <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {team.map((c, i) => {
                const Icon = c.icon;
                return (
                  <Reveal key={c.title} delay={(i % 3) * 0.06}>
                    <div className="weha-card h-full p-7" data-cursor="hover" data-testid={`seo-role-${i + 1}`}>
                      <span className="grid h-11 w-11 place-items-center rounded-xl" style={{ background: "var(--weha-teal-soft)" }}>
                        <Icon size={20} className="text-weha-teal" />
                      </span>
                      <h3 className="weha-display text-2xl mt-5 text-weha-text">{c.title}</h3>
                      <p className="mt-3 text-sm text-weha-muted leading-relaxed">{c.body}</p>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>
      </ScrollSection>

      {/* SECTION 3 · SAFE TO HAND OVER */}
      <ScrollSection direction="right" settle depth={0.4} intensity={0.4}>
        <section className="section-solid relative py-24 md:py-32" data-testid="seo-trust">
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <Reveal>
              <span className="text-xs font-semibold tracking-[0.2em] uppercase text-weha-teal">Your site, your data, your call</span>
              <h2 className="weha-display text-3xl md:text-5xl mt-3 text-weha-text max-w-4xl">
                Built to be trusted with your website.
              </h2>
            </Reveal>
            <div className="mt-12 grid gap-6 md:grid-cols-2">
              {guarantees.map((g, i) => {
                const Icon = g.icon;
                return (
                  <Reveal key={g.title} delay={(i % 2) * 0.06}>
                    <div className="weha-card h-full p-7" data-cursor="hover">
                      <span className="grid h-11 w-11 place-items-center rounded-xl" style={{ background: "var(--weha-teal-soft)" }}>
                        <Icon size={20} className="text-weha-teal" />
                      </span>
                      <h3 className="weha-display text-2xl mt-5 text-weha-text">{g.title}</h3>
                      <p className="mt-3 text-sm text-weha-muted leading-relaxed">{g.body}</p>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>
      </ScrollSection>

      {/* SECTION 3b · HOW IT WORKS WITH YOU */}
      <ScrollSection direction="left" settle depth={0.5} intensity={0.45}>
        <section className="section-glass relative section-surface border-y border-weha-border py-24 md:py-32" data-testid="seo-rhythm">
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <Reveal>
              <span className="text-xs font-semibold tracking-[0.2em] uppercase text-weha-teal">A day with Ragnar</span>
              <h2 className="weha-display text-3xl md:text-5xl mt-3 text-weha-text max-w-3xl">
                It works like a team you hired.
              </h2>
            </Reveal>
            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {rhythm.map((r, i) => {
                const Icon = r.icon;
                return (
                  <Reveal key={r.title} delay={(i % 3) * 0.06}>
                    <div className="weha-card h-full p-7" data-cursor="hover">
                      <span className="grid h-11 w-11 place-items-center rounded-xl" style={{ background: "var(--weha-teal-soft)" }}>
                        <Icon size={20} className="text-weha-teal" />
                      </span>
                      <h3 className="weha-display text-2xl mt-5 text-weha-text">{r.title}</h3>
                      <p className="mt-3 text-sm text-weha-muted leading-relaxed">{r.body}</p>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>
      </ScrollSection>

      {/* SECTION 3c · NOTHING HIDDEN */}
      <ScrollSection direction="right" settle depth={0.4} intensity={0.4}>
        <section className="section-solid relative py-24 md:py-32" data-testid="seo-open-book">
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <Reveal>
              <span className="text-xs font-semibold tracking-[0.2em] uppercase text-weha-teal">Nothing hidden</span>
              <h2 className="weha-display text-3xl md:text-5xl mt-3 text-weha-text max-w-4xl">
                See how the work gets done, not just the report.
              </h2>
            </Reveal>
            <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {openBook.map((o, i) => {
                const Icon = o.icon;
                return (
                  <Reveal key={o.title} delay={(i % 3) * 0.06}>
                    <div className="weha-card h-full p-7" data-cursor="hover">
                      <span className="grid h-11 w-11 place-items-center rounded-xl" style={{ background: "var(--weha-teal-soft)" }}>
                        <Icon size={20} className="text-weha-teal" />
                      </span>
                      <h3 className="weha-display text-2xl mt-5 text-weha-text">{o.title}</h3>
                      <p className="mt-3 text-sm text-weha-muted leading-relaxed">{o.body}</p>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>
      </ScrollSection>

      {/* SECTION 3d · PACKAGES */}
      <ScrollSection direction="left" settle depth={0.5} intensity={0.45}>
        <section className="section-glass relative section-surface border-y border-weha-border py-24 md:py-32" data-testid="seo-packages">
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <Reveal>
              <span className="text-xs font-semibold tracking-[0.2em] uppercase text-weha-teal">Three ways to install</span>
              <h2 className="weha-display text-3xl md:text-5xl mt-3 text-weha-text max-w-3xl">
                Pick the team that fits your site.
              </h2>
            </Reveal>
            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {packages.map((k, i) => (
                <Reveal key={k.tag} delay={(i % 3) * 0.06}>
                  <div className="weha-card h-full p-7" data-cursor="hover" data-testid={`seo-package-${k.tag}`}>
                    <span className="grid h-11 w-11 place-items-center rounded-xl weha-display text-xl text-weha-teal" style={{ background: "var(--weha-teal-soft)" }}>
                      {k.tag}
                    </span>
                    <h3 className="weha-display text-2xl mt-5 text-weha-text">{k.title}</h3>
                    <p className="mt-3 text-sm text-weha-muted leading-relaxed">{k.body}</p>
                  </div>
                </Reveal>
              ))}
            </div>
            <Reveal delay={0.1}>
              <p className="mt-10 flex gap-3 text-sm text-weha-muted max-w-3xl leading-relaxed">
                <Package size={16} className="mt-0.5 shrink-0 text-weha-teal" />
                Add Local SEO to any package. Every role you choose starts on day one. Pricing comes with
                general release; for now we are choosing pilot partners.
              </p>
            </Reveal>
          </div>
        </section>
      </ScrollSection>

      {/* SECTION 4 · HOW IT STARTS */}
      <ScrollSection direction="right" settle depth={0.4} intensity={0.4}>
        <section className="section-solid relative py-24 md:py-32" data-testid="seo-steps">
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <Reveal>
              <span className="text-xs font-semibold tracking-[0.2em] uppercase text-weha-teal">How it starts</span>
              <h2 className="weha-display text-3xl md:text-5xl mt-3 text-weha-text max-w-3xl">
                From your data to a working crew.
              </h2>
            </Reveal>
            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {steps.map((s, i) => (
                <Reveal key={s.n} delay={(i % 3) * 0.06}>
                  <div className="weha-card h-full p-7" data-cursor="hover">
                    <span className="weha-display text-4xl text-weha-teal/40">{s.n}</span>
                    <h3 className="weha-display text-2xl mt-3 text-weha-text">{s.title}</h3>
                    <p className="mt-3 text-sm text-weha-muted leading-relaxed">{s.body}</p>
                  </div>
                </Reveal>
              ))}
            </div>
            <Reveal delay={0.1}>
              <p className="mt-10 text-sm text-weha-muted max-w-3xl leading-relaxed">
                Ragnar runs on our own website first. Pilot places are limited, for businesses in India, the
                United States and Canada.
              </p>
            </Reveal>
          </div>
        </section>
      </ScrollSection>

      <CTABanner
        heading="Want an AI SEO director on your server?"
        sub="Apply for a pilot place. We will let you know if it fits and what Ragnar would work on first."
        cta="Join the Ragnar pilot"
        testid="seo-cta"
      />
    </div>
  );
}
