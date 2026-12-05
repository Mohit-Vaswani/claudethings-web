"use client";

import { useState } from "react";

/* =====================================================================
   USE CASES — "what would I actually do with this?"
   One business goal per tab. Each one plays out as a playbook: who it is
   for, the one prompt you type, the agents / skills / commands that pick
   it up in order, and what is sitting in your repo afterwards.
   Every name below is a real component shipped in the kits (the same ones
   the Kit Explorer lists), so keep them in sync if a component is renamed.
   Outcomes are deliverables, never invented traffic or revenue numbers.
   ===================================================================== */

type Kind = "agent" | "skill" | "cmd";
type KitTag = "Marketing Kit" | "Engineer Kit" | "Both kits";

interface Step {
  kind: Kind;
  name: string;
  does: string;
}

interface UseCase {
  id: string;
  ic: string;
  tab: string;
  kit: KitTag;
  headline: string;
  scene: string;
  goodFor: string[];
  prompt: string;
  steps: Step[];
  outcomes: string[];
}

const CASES: UseCase[] = [
  {
    id: "seo",
    ic: "⌕",
    tab: "Get found on Google",
    kit: "Marketing Kit",
    headline: "Your blog has posts. Google just isn't sending anyone.",
    scene:
      "You run a small SaaS. There are twenty articles on the blog and the traffic graph is flat. You don't need more posts. You need to know which ones to fix, which to write next, and why the site leaks rankings.",
    goodFor: ["SaaS", "Content sites", "Agencies"],
    prompt: "/seo-audit the whole site, then plan the next 12 weeks of content around the gaps and draft the first post",
    steps: [
      { kind: "cmd", name: "/seo-audit", does: "Technical, on-page and content-gap pass over every page, split into quick wins and real projects" },
      { kind: "agent", name: "seo-technical", does: "Checks crawlability, indexing and Core Web Vitals the way Googlebot sees them" },
      { kind: "agent", name: "seo-specialist", does: "Maps keywords to search intent and finds pages that are competing with each other" },
      { kind: "cmd", name: "/content-calendar", does: "Turns the gaps into a 12-week plan, ordered by what's easiest to win" },
      { kind: "cmd", name: "/blog-post", does: "content-marketer drafts post #1, and brand-voice keeps it sounding like you" },
    ],
    outcomes: [
      "Prioritised SEO audit",
      "Fix list for titles, metas and internal links",
      "12-week content calendar",
      "First post, ready to edit",
    ],
  },
  {
    id: "ai",
    ic: "◐",
    tab: "Get cited by AI search",
    kit: "Marketing Kit",
    headline: "People ask ChatGPT now. Does it ever mention you?",
    scene:
      "Your buyers ask Perplexity and ChatGPT for “the best tool for X”, and your competitors come up while you don't. GEO is now a channel of its own, and almost nobody is working on it yet.",
    goodFor: ["SaaS", "B2B", "Newer brands"],
    prompt: "Run a GEO audit on our site and fix whatever stops ChatGPT, Perplexity and AI Overviews from citing us",
    steps: [
      { kind: "skill", name: "geo-audit", does: "Scores AI citability, crawler access, llms.txt and brand mentions for each platform" },
      { kind: "agent", name: "search-ai-optimization-expert", does: "Rewrites key pages answer-first, so a model can lift a clean quote from them" },
      { kind: "agent", name: "seo-schema", does: "Adds the structured data that tells engines what each page actually is" },
      { kind: "agent", name: "competitive-analyst", does: "Finds which sources the AI answers already trust in your category" },
    ],
    outcomes: [
      "GEO audit by platform",
      "llms.txt + robots.txt changes",
      "Answer-first page rewrites",
      "Schema markup patch",
    ],
  },
  {
    id: "launch",
    ic: "⟐",
    tab: "Launch a product",
    kit: "Both kits",
    headline: "Launch day is Thursday. You have a feature and a tweet.",
    scene:
      "You built the thing. Now it needs a position, a landing page, an email to the list, a press note and posts on every channel, all saying the same thing about what the feature actually does.",
    goodFor: ["Indie hackers", "Startups", "Product teams"],
    prompt: "/launch-plan for the new team workspaces feature, launching Thursday",
    steps: [
      { kind: "cmd", name: "/competitor-brief", does: "What rivals already claim, so the launch takes the angle nobody has used" },
      { kind: "cmd", name: "/value-prop", does: "Sharpens the claim until a competitor couldn't paste it onto their own site" },
      { kind: "cmd", name: "/landing-page", does: "Full page copy built on the real feature, because it reads your codebase" },
      { kind: "cmd", name: "/email-sequence", does: "A three-email arc for the list: teaser, launch and last call" },
      { kind: "cmd", name: "/publisher-all", does: "One announcement, adapted and posted to dev.to, Medium, LinkedIn and X" },
    ],
    outcomes: [
      "Day-by-day launch calendar",
      "Landing page copy",
      "Launch emails",
      "Press release + social pack",
    ],
  },
  {
    id: "cro",
    ic: "⊛",
    tab: "Convert more visitors",
    kit: "Marketing Kit",
    headline: "Traffic is fine. Sign-ups aren't.",
    scene:
      "People land on the pricing page and leave. You've changed the button colour twice. What's actually wrong is somewhere between the offer, the page and the first five minutes after sign-up.",
    goodFor: ["SaaS", "E-commerce", "Courses"],
    prompt: "Tear down our pricing page and sign-up flow, find where we lose people, and rewrite the weakest step",
    steps: [
      { kind: "agent", name: "growth-strategist", does: "Finds the one step in the funnel that's actually the bottleneck" },
      { kind: "skill", name: "page-cro", does: "Line-by-line teardown of the page: clarity, friction, proof and objections" },
      { kind: "skill", name: "offers", does: "Restructures the offer, guarantee and risk reversal, with pricing-strategy alongside" },
      { kind: "skill", name: "signup-flow", does: "Removes the fields and steps that cost you sign-ups" },
      { kind: "cmd", name: "/email-sequence", does: "An onboarding flow that gets new users to their first win" },
    ],
    outcomes: [
      "Funnel teardown",
      "Rewritten pricing page",
      "Leaner sign-up flow",
      "Onboarding emails",
    ],
  },
  {
    id: "monetize",
    ic: "⌂",
    tab: "Start charging for your app",
    kit: "Engineer Kit",
    headline: "The app works. It just doesn't make money yet.",
    scene:
      "You have users and no paid plan, because billing means webhooks, entitlements, edge cases and tests you keep putting off. That's a weekend you never find.",
    goodFor: ["Side projects", "SaaS", "Mobile + web apps"],
    prompt: "/create-feature add a Pro plan with Stripe checkout, webhooks, usage limits and tests",
    steps: [
      { kind: "agent", name: "tech-lead", does: "Breaks it into schema, billing, gating and UI, then hands each part out" },
      { kind: "skill", name: "stripe-integration", does: "Checkout, webhooks and idempotency, including the failure cases" },
      { kind: "agent", name: "backend-architect", does: "Entitlements model and the server-side checks that enforce them" },
      { kind: "agent", name: "test-automator", does: "Tests for every path, cancelled and failed payments included" },
      { kind: "agent", name: "shipper", does: "Release gate: blocks the merge until it's actually ready" },
    ],
    outcomes: [
      "Working checkout",
      "Webhook handler",
      "Plan limits enforced server-side",
      "Passing test suite",
    ],
  },
  {
    id: "harden",
    ic: "⚿",
    tab: "Get fast and safe before you scale",
    kit: "Engineer Kit",
    headline: "Traffic is coming. Will the site hold up?",
    scene:
      "A launch, a Product Hunt day, a post that takes off. It's the worst moment to find a 2 MB bundle, a leaked key in git history or a deploy with no rollback.",
    goodFor: ["Any web app", "Pre-launch", "Agencies"],
    prompt: "Get us production-ready: audit performance and security, fix what matters, and give me a deploy checklist",
    steps: [
      { kind: "cmd", name: "/performance-audit", does: "Measures before cutting anything, then finds the slow paths and heavy imports" },
      { kind: "cmd", name: "/optimize-bundle-size", does: "Cuts the dependencies that actually cost load time" },
      { kind: "cmd", name: "/secrets-scanner", does: "Sweeps the working tree and git history for keys that shouldn't be there" },
      { kind: "agent", name: "security-auditor", does: "Threat-models the app: authz holes, injection, unsafe defaults" },
      { kind: "cmd", name: "/deploy-checklist", does: "Migrations, env, rollback path and monitoring, written down and run" },
    ],
    outcomes: [
      "Smaller, faster bundle",
      "Security findings, fixed",
      "Clean secrets scan",
      "Rollback-ready deploy plan",
    ],
  },
  {
    id: "local",
    ic: "⌖",
    tab: "Win local customers",
    kit: "Marketing Kit",
    headline: "Customers search “near me”. Your competitor shows up first.",
    scene:
      "A clinic, a studio, a shop or a services firm. You win or lose in the Google Maps pack, and that comes down to your profile, citations, reviews and location pages, not your logo.",
    goodFor: ["Local business", "Multi-location", "Local agencies"],
    prompt: "Why aren't we showing up on Google Maps for our services? Fix it and build pages for each area we serve",
    steps: [
      { kind: "skill", name: "local-seo-audit", does: "Diagnoses the map-pack gap: profile, categories, citations and reviews" },
      { kind: "agent", name: "seo-local", does: "Fixes NAP consistency and plans a review-request routine" },
      { kind: "agent", name: "seo-schema", does: "LocalBusiness schema for each location and service" },
      { kind: "cmd", name: "/landing-page", does: "One page per area served, each written for that area rather than templated" },
    ],
    outcomes: [
      "Google Business Profile fix list",
      "Citation clean-up plan",
      "Local schema",
      "Area landing pages",
    ],
  },
];

const KIND_LABEL: Record<Kind, string> = { agent: "agent", skill: "skill", cmd: "command" };

export default function UseCaseShowcase() {
  const [id, setId] = useState(CASES[0].id);
  const uc = CASES.find((c) => c.id === id) ?? CASES[0];
  const i = CASES.indexOf(uc);
  const next = CASES[(i + 1) % CASES.length];

  return (
    <section id="use-cases" className="nx-sec">
      <div className="nx-wrap">
        <div className="nx-fade">
          <div className="nx-label">
            <span className="ic" aria-hidden="true">
              ◎
            </span>
            Use cases
          </div>
          <h2 className="nx-h2">Pick a goal. Watch the team take it on.</h2>
          <p className="nx-lead">
            Seven jobs you can hand AgentsKit to grow a business, a website or an app. You type
            one prompt, and the right specialists pick it up in order.
          </p>
        </div>

        <div className="nx-uc-goals nx-fade" role="tablist" aria-label="Business goal">
          {CASES.map((c) => (
            <button
              key={c.id}
              type="button"
              role="tab"
              id={`uc-tab-${c.id}`}
              aria-selected={c.id === id}
              aria-controls="uc-panel"
              className={`nx-uc-goal${c.id === id ? " on" : ""}`}
              onClick={() => setId(c.id)}
            >
              <span className="ic" aria-hidden="true">
                {c.ic}
              </span>
              {c.tab}
            </button>
          ))}
        </div>

        <div
          className="nx-uc"
          key={uc.id}
          id="uc-panel"
          role="tabpanel"
          aria-labelledby={`uc-tab-${uc.id}`}
        >
          <div className="nx-uc-story">
            <div className="nx-uc-meta">
              <span className={`nx-uc-kit k-${uc.kit === "Engineer Kit" ? "eng" : uc.kit === "Marketing Kit" ? "mkt" : "both"}`}>
                {uc.kit}
              </span>
              <span className="nx-uc-for">Good for {uc.goodFor.join(" · ")}</span>
            </div>
            <h3>{uc.headline}</h3>
            <p>{uc.scene}</p>

            <div className="nx-uc-prompt">
              <div className="nx-mini">You type</div>
              <code>
                <span className="pr">›</span> {uc.prompt}
              </code>
            </div>
          </div>

          <div className="nx-uc-run">
            <div className="nx-mini">What runs</div>
            <ol className="nx-uc-steps">
              {uc.steps.map((s, n) => (
                <li key={s.name} style={{ animationDelay: `${120 + n * 140}ms` }}>
                  <span className={`nx-uc-chip c-${s.kind}`}>
                    <i>{KIND_LABEL[s.kind]}</i>
                    {s.name}
                  </span>
                  <span className="nx-uc-does">{s.does}</span>
                </li>
              ))}
            </ol>

            <div className="nx-uc-out" style={{ animationDelay: `${180 + uc.steps.length * 140}ms` }}>
              <div className="nx-mini">What you end up with</div>
              <ul>
                {uc.outcomes.map((o) => (
                  <li key={o}>{o}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="nx-uc-foot nx-fade">
          <button type="button" className="nx-uc-next" onClick={() => setId(next.id)}>
            Next: {next.tab} <span aria-hidden="true">→</span>
          </button>
          <span>
            Every step is something you can also run on its own.{" "}
            <a href="#pricing">See what&apos;s in each kit</a>
          </span>
        </div>
      </div>
    </section>
  );
}
