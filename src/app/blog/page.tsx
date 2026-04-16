"use client";

import Link from "next/link";
import { useState } from "react";

/* ------------------------------------------------------------------ */
/*  Data                                                               */
/* ------------------------------------------------------------------ */

const FEATURED_POST = {
  label: "FEATURED",
  date: "Apr 15, 2026",
  title: "Suspend vs. Snapshot: Pause a Sandbox or Save It for Reuse?",
  description:
    "Suspending preserves live state for short-term pauses; snapshots serialize it for long-term reuse. Learn which primitive to reach for when you build agents on Tensorlake sandboxes.",
  href: "/blog/suspend-vs-snapshot-pause-a-sandbox-or-save-it-for-reuse",
};

type Category = "All resources" | "Product Updates" | "Developer Stories" | "Insights";

interface BlogPost {
  title: string;
  description: string;
  readingTime: string;
  category: Category;
  href: string;
}

const CATEGORIES: Category[] = [
  "All resources",
  "Product Updates",
  "Developer Stories",
  "Insights",
];

const BLOG_POSTS: BlogPost[] = [
  {
    title: "Autoresearch on Steroids with Sandboxes",
    description:
      "Last month, Andrej Karpathy published autoresearch. The idea is simple: give an LLM agent a training script and let it iterate on research ideas, run experiments, and write up the results automatically.",
    readingTime: "5 min read",
    category: "Developer Stories",
    href: "#",
  },
  {
    title: "Harbor x TensorLake: Infrastructure for Agentic Evals",
    description:
      "We are thrilled to unveil the integration of TensorLake as a first-class environment provider in Harbor, enabling seamless infrastructure for agentic evaluations at scale.",
    readingTime: "3 min read",
    category: "Product Updates",
    href: "#",
  },
  {
    title: "Introducing Agentic Form Filling: Automating Document Data Entry",
    description:
      "Agentic form filling: an end-to-end pipeline that detects form widgets, classifies field types, and fills them with extracted values using a combination of vision models and structured extraction.",
    readingTime: "5 min read",
    category: "Product Updates",
    href: "#",
  },
  {
    title: "Stop Parsing the Same Document Twice",
    description:
      "Stop paying the OCR tax every time you tweak an extraction schema. Learn how caching parsed document representations can cut costs and latency dramatically.",
    readingTime: "4 min read",
    category: "Insights",
    href: "#",
  },
  {
    title: "Agentic Key/Value Extraction",
    description:
      "Agentic Key/Value Extraction intelligently detects and processes forms within documents, leveraging multi-step reasoning to handle complex layouts, nested fields, and ambiguous labels.",
    readingTime: "8 min read",
    category: "Product Updates",
    href: "#",
  },
  {
    title:
      "Building a Production-Ready GraphRAG Pipeline with TensorLake",
    description:
      "A step-by-step guide to building retrieval-augmented generation pipelines backed by knowledge graphs, using TensorLake orchestration for ingestion, chunking, and entity extraction.",
    readingTime: "4-6 min read",
    category: "Developer Stories",
    href: "#",
  },
  {
    title:
      "Stopping Runaway Generation: A Production Solution for VLM Table Parsing",
    description:
      "Vision-language models often enter infinite repetition loops when parsing sparse tables. We present a production-tested approach to detect and halt runaway generation before it wastes tokens.",
    readingTime: "8 min read",
    category: "Insights",
    href: "#",
  },
  {
    title: "The End of Database-Backed Workflow Engines",
    description:
      "Why persistent-process runtimes are replacing database-backed workflow engines for durable execution, and what that means for the next generation of agentic infrastructure.",
    readingTime: "4-6 min read",
    category: "Insights",
    href: "#",
  },
  {
    title: "Agentic Table Merging",
    description:
      "Tensorlake's Agentic Table Merging reconstructs fragments into a single coherent table, handling column alignment, header propagation, and cross-page splits automatically.",
    readingTime: "8 min read",
    category: "Product Updates",
    href: "#",
  },
];

const TESTIMONIALS = [
  {
    quote:
      "With Tensorlake, we\u2019ve been able to handle complex document parsing and data formats that many other providers don\u2019t support natively, at a throughput that significantly improves our application\u2019s UX. Beyond the technology, the team\u2019s responsiveness stands out, they quickly iterate on our feedback and continuously expand the model\u2019s capabilities.",
    name: "Vincent Di Pietro",
    title: "Founder, Novis AI",
  },
  {
    quote:
      "At SIXT, we\u2019re building AI-powered experiences for millions of customers while managing the complexity of enterprise-scale data. TensorLake gives us the foundation we need\u2014reliable document ingestion that runs securely in our VPC to power our generative AI initiatives.",
    name: "Boyan Dimitrov",
    title: "CTO, Sixt",
  },
  {
    quote:
      "Tensorlake enabled us to avoid building and operating an in-house OCR pipeline by providing a robust, scalable OCR and document ingestion layer with excellent accuracy and feature coverage. Ongoing improvements to the platform, combined with strong technical support, make it a dependable foundation for our scientific document workflows.",
    name: "Yaroslav Sklabinskyi",
    title: "Principal Software Engineer, Reliant AI",
  },
  {
    quote:
      "For BindHQ customers, the integration with Tensorlake represents a shift from manual data handling to intelligent automation, helping insurance businesses operate with greater precision, and responsiveness across a variety of transactions",
    name: "Cristian Joe",
    title: "CEO @ BindHQ",
  },
  {
    quote:
      "Tensorlake let us ship faster and stay reliable from day one. Complex stateful AI workloads that used to require serious infra engineering are now just long-running functions. As we scale, that means we can stay lean\u2014building product, not managing infrastructure.",
    name: "Arpan Bhattacharya",
    title: "CEO, The Intelligent Search Company",
  },
];

/* ------------------------------------------------------------------ */
/*  Decorative SVG helpers                                             */
/* ------------------------------------------------------------------ */

function WavyLines({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 400 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      preserveAspectRatio="none"
    >
      <path
        d="M0 80 C50 40, 100 120, 150 80 S250 40, 300 80 S400 120, 400 80"
        stroke="var(--green-2)"
        strokeWidth="2"
        opacity="0.5"
      />
      <path
        d="M0 100 C50 60, 100 140, 150 100 S250 60, 300 100 S400 140, 400 100"
        stroke="var(--green-1)"
        strokeWidth="2"
        opacity="0.4"
      />
      <path
        d="M0 120 C50 80, 100 160, 150 120 S250 80, 300 120 S400 160, 400 120"
        stroke="var(--green-2)"
        strokeWidth="1.5"
        opacity="0.3"
      />
      <path
        d="M0 60 C60 30, 120 90, 180 60 S280 30, 340 60 S400 90, 400 60"
        stroke="var(--green-1)"
        strokeWidth="1"
        opacity="0.25"
      />
      <path
        d="M0 140 C70 110, 130 170, 200 140 S300 110, 360 140 S400 170, 400 140"
        stroke="var(--green-2)"
        strokeWidth="1"
        opacity="0.2"
      />
    </svg>
  );
}

function CardDecoration() {
  return (
    <svg
      viewBox="0 0 400 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="absolute inset-0 w-full h-full"
      preserveAspectRatio="xMidYMid slice"
    >
      <path
        d="M0 100 C80 60, 160 140, 240 100 S400 60, 400 100"
        stroke="var(--green-1)"
        strokeWidth="1.5"
        opacity="0.15"
      />
      <path
        d="M0 120 C100 80, 200 160, 300 120 S400 80, 400 120"
        stroke="var(--green-2)"
        strokeWidth="1"
        opacity="0.12"
      />
      <circle cx="320" cy="80" r="40" fill="var(--green-1)" opacity="0.04" />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/*  Page component                                                     */
/* ------------------------------------------------------------------ */

export default function BlogPage() {
  const [activeCategory, setActiveCategory] = useState<Category>("All resources");

  const filteredPosts =
    activeCategory === "All resources"
      ? BLOG_POSTS
      : BLOG_POSTS.filter((p) => p.category === activeCategory);

  return (
    <div className="bg-background min-h-screen">
      {/* ── Featured post hero ─────────────────────────────────── */}
      <section className="pt-12 grid-bg">
        <div className="max-w-[1400px] mx-auto px-6 py-16 md:py-24">
          <Link
            href={FEATURED_POST.href}
            className="grid md:grid-cols-2 gap-8 md:gap-12 items-center group"
          >
            {/* Left – text */}
            <div>
              <p className="font-mono text-xs text-muted mb-4 tracking-wider">
                {FEATURED_POST.label}{" "}
                <span className="text-border mx-1">|</span>{" "}
                {FEATURED_POST.date}
              </p>
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-medium leading-tight text-foreground group-hover:text-green-1 transition-colors">
                {FEATURED_POST.title}
              </h1>
              <p className="mt-4 text-base md:text-lg text-muted leading-relaxed max-w-xl">
                {FEATURED_POST.description}
              </p>
              <span className="inline-flex items-center gap-2 mt-6 font-mono text-sm text-green-1">
                Read article
                <ArrowRight />
              </span>
            </div>

            {/* Right – decorative hero image */}
            <div className="relative h-64 md:h-80 lg:h-96 overflow-hidden bg-gradient-to-br from-green-3 via-surface to-green-3/40 border border-border">
              <WavyLines className="absolute inset-0 w-full h-full" />
              <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent" />
              {/* Abstract circles */}
              <div className="absolute top-8 right-8 w-24 h-24 rounded-full bg-green-1/15 blur-xl" />
              <div className="absolute bottom-12 left-12 w-32 h-32 rounded-full bg-green-2/10 blur-2xl" />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 rounded-full border border-green-1/30" />
            </div>
          </Link>
        </div>
      </section>

      {/* ── Filter tabs ────────────────────────────────────────── */}
      <section className="border-b border-border">
        <div className="max-w-[1400px] mx-auto px-6">
          <div className="flex flex-wrap gap-2 py-4">
            {CATEGORIES.map((cat) => {
              const isActive = cat === activeCategory;
              return (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`font-mono text-sm px-4 py-1.5 transition-colors ${
                    isActive
                      ? "bg-green-1/10 text-green-1 border border-green-1"
                      : "text-muted border border-border hover:text-foreground hover:border-foreground/30"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Blog post grid ─────────────────────────────────────── */}
      <section className="py-16 md:py-24">
        <div className="max-w-[1400px] mx-auto px-6">
          {filteredPosts.length === 0 ? (
            <p className="text-center text-muted font-mono text-sm py-16">
              No posts in this category yet.
            </p>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredPosts.map((post) => (
                <BlogCard key={post.title} post={post} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ── CTA section ────────────────────────────────────────── */}
      <section className="border-t border-border grid-bg">
        <div className="max-w-[1400px] mx-auto px-6 py-16 md:py-24 text-center">
          <h2 className="text-3xl md:text-4xl font-medium text-foreground">
            Get server-less runtime for agents and data ingestion
          </h2>
          <p className="mt-3 text-muted text-lg">
            Data ingestion like never before.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="https://cloud.tensorlake.ai/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-sm text-green-1 bg-green-1/10 border border-green-1 px-6 py-2.5 hover:bg-green-1/20 transition-colors inline-flex items-center gap-2"
            >
              TRY TENSORLAKE
              <ArrowRight />
            </Link>
            <Link
              href="https://calendly.com/diptanu-tensorlake/30min"
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-sm text-muted border border-border px-6 py-2.5 hover:text-foreground hover:border-foreground/30 transition-colors"
            >
              REQUEST A DEMO
            </Link>
          </div>
        </div>
      </section>

      {/* ── Testimonials ───────────────────────────────────────── */}
      <section className="border-t border-border py-16 md:py-24">
        <div className="max-w-[1400px] mx-auto px-6">
          <p className="font-mono text-xs text-muted tracking-wider mb-8">
            TRUSTED BY PRO DEVS GLOBALLY
          </p>
        </div>

        {/* Horizontal scroll container */}
        <div className="overflow-x-auto">
          <div className="flex gap-5 px-6 pb-4 min-w-max max-w-none">
            {TESTIMONIALS.map((t) => (
              <div
                key={t.name}
                className="w-[340px] flex-shrink-0 border border-border p-6 bg-surface hover:border-green-1/30 transition-colors"
              >
                <p className="text-sm text-foreground leading-relaxed mb-6">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div>
                  <p className="text-sm font-medium text-foreground">
                    {t.name}
                  </p>
                  <p className="font-mono text-xs text-muted mt-0.5">
                    {t.title}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Sub-components                                                     */
/* ------------------------------------------------------------------ */

function BlogCard({ post }: { post: BlogPost }) {
  return (
    <Link
      href={post.href}
      className="group border border-border overflow-hidden hover:border-green-1/50 transition-colors flex flex-col"
    >
      {/* Image placeholder */}
      <div className="relative h-48 bg-surface-light overflow-hidden">
        <CardDecoration />
        {/* Subtle grid overlay */}
        <div className="absolute inset-0 grid-bg-light" />
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col flex-1 bg-background">
        <h3 className="text-lg font-medium text-foreground leading-snug group-hover:text-green-1 transition-colors">
          {post.title}
        </h3>
        <p className="mt-2 text-sm text-muted leading-relaxed line-clamp-3 flex-1">
          {post.description}
        </p>
        <span className="mt-4 font-mono text-xs text-muted">
          {post.readingTime}
        </span>
      </div>
    </Link>
  );
}

function ArrowRight() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M3 8H13M13 8L9 4M13 8L9 12"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
