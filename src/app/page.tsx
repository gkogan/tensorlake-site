"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

/* ------------------------------------------------------------------ */
/*  Shared small components                                           */
/* ------------------------------------------------------------------ */

function ArrowIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 16 16"
      fill="none"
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

function SectionLabel({
  children,
  light = false,
}: {
  children: React.ReactNode;
  light?: boolean;
}) {
  return (
    <div className="flex items-center gap-2 mb-4">
      <Image
        src="/images/green-sq-2.svg"
        alt=""
        width={10}
        height={10}
        className="flex-shrink-0"
      />
      <span
        className={`font-mono text-xs uppercase tracking-wider ${
          light ? "text-green-3" : "text-green-1"
        }`}
      >
        {children}
      </span>
    </div>
  );
}

function DocButton({
  href,
  children,
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <Link
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center gap-2 font-mono text-sm border border-green-1 text-green-1 px-5 py-2.5 hover:bg-green-1/10 transition-colors ${className}`}
    >
      {children}
      <ArrowIcon />
    </Link>
  );
}

/* ------------------------------------------------------------------ */
/*  1. HERO                                                           */
/* ------------------------------------------------------------------ */

const sdkCode = {
  python: `from tensorlake.sandbox import SandboxClient

client = SandboxClient(api_key="...")

sbx = client.create_and_connect(name="xyz", cpus=4.0,
memory_mb=8000)`,
  typescript: `import { SandboxClient } from "@tensorlake/sdk";

const client = new SandboxClient({ apiKey: "..." });

const sbx = await client.createAndConnect({
  name: "xyz", cpus: 4.0, memoryMb: 8000,
});`,
};

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <button
      onClick={handleCopy}
      className="text-muted hover:text-green-1 transition-colors p-1"
      title="Copy to clipboard"
    >
      {copied ? (
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="20 6 9 17 4 12" />
        </svg>
      ) : (
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
          <path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1" />
        </svg>
      )}
    </button>
  );
}

function HeroCodeBlock() {
  const [sdkLang, setSdkLang] = useState<"python" | "typescript">("python");

  const installCode = "npm install -g tensorlakeai/tensorlake";
  const terminalCode = `tl sbx new --cpus 2 --memory 2000 xyz\n\ntl sbx ssh xyz`;
  const currentSdkCode = sdkCode[sdkLang];

  return (
    <div className="bg-surface border border-border overflow-hidden font-mono text-sm w-full max-w-[560px]">
      {/* Install section */}
      <div className="border-b border-border">
        <div className="flex items-center justify-between px-4 pt-3 pb-1">
          <div className="flex items-center gap-2">
            <Image src="/images/green-sq-2.svg" alt="" width={8} height={8} />
            <span className="text-xs text-muted uppercase tracking-wider">Install Tensorlake</span>
          </div>
          <CopyButton text={installCode} />
        </div>
        <pre className="px-4 pb-3 pt-2 text-green-1 text-xs overflow-x-auto">
          <code>{installCode}</code>
        </pre>
      </div>

      {/* Create sandbox section */}
      <div className="border-b border-border">
        <div className="flex items-center justify-between px-4 pt-3 pb-1">
          <div className="flex items-center gap-2">
            <Image src="/images/green-sq-2.svg" alt="" width={8} height={8} />
            <span className="text-xs text-muted uppercase tracking-wider">Create a Sandbox</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs text-muted uppercase tracking-wider">Terminal</span>
            <CopyButton text={terminalCode} />
          </div>
        </div>
        <pre className="px-4 pb-3 pt-2 text-foreground/80 text-xs overflow-x-auto whitespace-pre-wrap">
          <code>
            <span className="text-muted">{"  "}</span>tl sbx new --cpus 2 --memory 2000 xyz{"\n\n"}
            <span className="text-muted">{"  "}</span>tl sbx ssh xyz
          </code>
        </pre>
      </div>

      {/* SDK section with language switcher */}
      <div>
        <div className="flex items-center justify-between px-4 pt-3 pb-1">
          <div className="flex items-center gap-2">
            <Image src="/images/green-sq-2.svg" alt="" width={8} height={8} />
            <span className="text-xs text-muted uppercase tracking-wider">Programming SDK</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex items-center bg-background rounded overflow-hidden border border-border">
              <button
                onClick={() => setSdkLang("python")}
                className={`px-2.5 py-0.5 text-xs uppercase tracking-wider transition-colors ${
                  sdkLang === "python"
                    ? "bg-green-1/15 text-green-1"
                    : "text-muted hover:text-foreground"
                }`}
              >
                Python
              </button>
              <button
                onClick={() => setSdkLang("typescript")}
                className={`px-2.5 py-0.5 text-xs uppercase tracking-wider transition-colors ${
                  sdkLang === "typescript"
                    ? "bg-green-1/15 text-green-1"
                    : "text-muted hover:text-foreground"
                }`}
              >
                TypeScript
              </button>
            </div>
            <CopyButton text={currentSdkCode} />
          </div>
        </div>
        <pre className="px-4 pb-4 pt-2 text-foreground/80 text-xs overflow-x-auto whitespace-pre-wrap">
          <code>{currentSdkCode}</code>
        </pre>
      </div>
    </div>
  );
}

function HeroSection() {
  return (
    <section className="pt-12 grid-bg">
      <div className="max-w-[1400px] mx-auto px-6 pt-[200px] md:pt-[280px] pb-16 md:pb-24">
        <div className="grid md:grid-cols-2 gap-12 items-end">
          {/* Left */}
          <div>
            <h1 className="text-5xl md:text-7xl font-medium leading-[1.08] mb-6">
              Lightspeed AI{"\n"}Native Sandboxes
            </h1>
            <p className="text-muted text-base leading-relaxed mb-8 max-w-md">
              Stateful compute for durable agentic loops + isolated tool/code
              execution. Pause mid-run, resume hours later in the exact state
              you left.
            </p>
            <DocButton href="https://docs.tensorlake.ai/introduction">
              READ THE DOCS
            </DocButton>
          </div>

          {/* Right - Code block */}
          <div className="flex justify-center md:justify-end">
            <HeroCodeBlock />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  2. FEATURE CARDS                                                  */
/* ------------------------------------------------------------------ */

const features = [
  {
    icon: "/images/bolt-icon.svg",
    title: "Fastest filesystem in any sandbox",
    description:
      "Compile code, run databases, process 5GB files. Real-time cloning to fork a sandbox into multiple copies all the same state.",
  },
  {
    icon: "/images/vp-icon.svg",
    title: "Runs in your VPC",
    description:
      "The data plane deploys directly in your cloud. Data doesn't leave your network. You use your own reserved instances and pricing.",
  },
  {
    icon: "/images/ms-icon.svg",
    title: "100K+ concurrent sandboxes",
    description:
      "Spin up 200 sandboxes per second. Run 100K at once. Cold start under a second.",
  },
  {
    icon: "/images/compass.svg",
    title: "Multi-cloud fleet",
    description:
      "Sandboxes spread across AWS, GCP, Hetzner, or bare metal automatically. Consistent CPU bundles across the fleet so RL training runs don't get variance from mismatched hardware.",
  },
  {
    icon: "/images/stateful.svg",
    title: "Stateful sandboxes",
    description:
      "Full state preserved on suspension or crash. Resume where you left off, debug what happened, or fork into a new sandbox. Auto-suspend watches memory access so you only pay when something is actually running.",
  },
];

function FeatureCardsSection() {
  return (
    <section className="bg-[#efefef]">
      <div className="max-w-[1400px] mx-auto px-6 py-16 md:py-24">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {features.map((f, i) => (
            <div
              key={i}
              className="border border-border/20 p-6 flex flex-col justify-between bg-white/60"
            >
              <div>
                <h3 className="font-mono text-sm uppercase tracking-wider font-medium text-background mb-3">
                  {f.title}
                </h3>
                <p className="text-background/70 text-sm leading-relaxed">
                  {f.description}
                </p>
              </div>
              <div className="mt-6">
                <Image
                  src="/images/vp-icon.svg"
                  alt=""
                  width={16}
                  height={16}
                  className="opacity-40"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  3. USE CASES (Side-by-side)                                       */
/* ------------------------------------------------------------------ */

interface UseCase {
  key: string;
  label: string;
  heading: string;
  description: string;
  ingredients: { title: string; description?: string }[];
}

const useCases: UseCase[] = [
  {
    key: "agents",
    label: "AGENTS",
    heading: "Execution Environments for Agents",
    description:
      "Run agent harnesses and tool calls in isolated environments, each with its own file system, shell and packages. The sandbox infrastructure provides consistent median and p99 latencies to enable good user experience.",
    ingredients: [
      {
        title: "Isolated runtime per sandbox",
        description:
          "Each sandbox runs in its own isolated environment with a dedicated file system, shell, and package set.",
      },
      { title: "Stateful by default" },
      { title: "Built for long-running sessions" },
      { title: "Dynamic resource control" },
    ],
  },
  {
    key: "rl",
    label: "RL INFRA INFRASTRUCTURE",
    heading: "Infrastructure for RL Environments",
    description:
      "Execute systemd, docker, browsers or any linux software in sandboxes. Sandboxes can be cloned with an API call to replicate the exact state for faster rollouts.",
    ingredients: [
      {
        title: "Prepare once, clone many",
        description:
          "Set up your environment once, then clone it instantly to create identical copies for parallel rollouts.",
      },
      { title: "Known starting state" },
      { title: "Scale rollouts and evals" },
      { title: "Dynamic Resource Allocation" },
    ],
  },
];

function UseCaseCard({ useCase }: { useCase: UseCase }) {
  return (
    <div className="flex flex-col">
      {/* Label */}
      <div className="flex items-center gap-2 mb-4">
        <Image
          src="/images/green-sq-2.svg"
          alt=""
          width={10}
          height={10}
          className="flex-shrink-0"
        />
        <span className="font-mono text-xs uppercase tracking-wider text-green-1">
          {useCase.label}
        </span>
      </div>

      {/* Heading */}
      <h3 className="text-3xl md:text-4xl font-medium text-foreground mb-4">
        {useCase.heading}
      </h3>

      {/* Description */}
      <p className="text-muted text-sm leading-relaxed mb-6">
        {useCase.description}
      </p>

      {/* Doc button */}
      <div className="mb-8">
        <DocButton href="https://docs.tensorlake.ai/introduction">
          READ THE DOCS
        </DocButton>
      </div>

      {/* Ingredients box */}
      <div className="overflow-hidden">
        {/* Green header bar */}
        <div className="bg-green-3 text-foreground font-mono text-xs uppercase tracking-wider px-4 py-2 flex items-center gap-2">
          <Image
            src="/images/green-sq-2.svg"
            alt=""
            width={8}
            height={8}
          />
          INGREDIENTS
        </div>
        {/* Items list */}
        <div className="bg-surface border border-border ">
          {useCase.ingredients.map((item, i) => (
            <div
              key={i}
              className={`px-4 py-3 ${
                i < useCase.ingredients.length - 1
                  ? "border-b border-border"
                  : ""
              }`}
            >
              <div className="flex items-center gap-3">
                <Image
                  src="/images/white-icon.svg"
                  alt=""
                  width={14}
                  height={14}
                  className="flex-shrink-0 opacity-60"
                />
                <span className="text-sm font-medium text-foreground">
                  {item.title}
                </span>
              </div>
              {i === 0 && item.description && (
                <p className="text-muted text-xs leading-relaxed mt-2 ml-[26px]">
                  {item.description}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function UseCasesSection() {
  return (
    <section className="bg-background">
      <div className="max-w-[1400px] mx-auto px-6 py-16 md:py-24">
        <div className="grid md:grid-cols-2 gap-12">
          {useCases.map((uc) => (
            <UseCaseCard key={uc.key} useCase={uc} />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  4. SCALE                                                          */
/* ------------------------------------------------------------------ */

const scaleFeatures = [
  {
    title: "Copy-on-write scheduling",
    description:
      "A copy on write state machine in the scheduler enables low latency placement decisions for millions of sandboxes in minutes",
  },
  {
    title: "Oversubscription on Dedicated Clusters",
    description:
      "The scheduler enables oversubscribing resources so you can pack more sandboxes on dedicated clusters",
  },
  {
    title: "Dynamic Resource Allocation",
    description:
      "Sandboxes are allocated resources dynamically without incurring scheduling overhead",
  },
  {
    title: "Heterogeneous Isolation Guarantees",
    description:
      "The dataplane of the scheduler uses a driver interface to enable resource isolation using Firecracker and CloudHypervisor based on workload characteristics",
  },
];

function ScaleSection() {
  return (
    <section className="bg-[#efefef]">
      <div className="max-w-[1400px] mx-auto px-6 py-16 md:py-24">
        <div className="flex items-center gap-2 mb-4">
          <Image
            src="/images/green-sq-2.svg"
            alt=""
            width={10}
            height={10}
            className="flex-shrink-0"
          />
          <span className="font-mono text-xs uppercase tracking-wider text-green-3">
            SCALE
          </span>
        </div>
        <h2 className="text-3xl md:text-5xl font-medium mb-6 max-w-3xl text-background">
          Cluster Scheduler Designed for Sandbox Orchestration
        </h2>
        <p className="text-background/70 text-base leading-relaxed mb-8 max-w-2xl">
          We built a state of the art cluster scheduler designed to handle high
          throughput sandbox creation at scale with consistent latency
        </p>

        {/* 3-column grid: cards around center diagram */}
        <div className="grid lg:grid-cols-3 gap-4">
          {/* Top-left card */}
          <div className="border border-border/20 p-6 border-t-2 border-t-green-1 flex flex-col justify-between bg-white/60">
            <div>
              <h3 className="text-lg font-medium text-background mb-2">
                {scaleFeatures[0].title}
              </h3>
              <p className="text-background/70 text-sm leading-relaxed">
                {scaleFeatures[0].description}
              </p>
            </div>
            <div className="mt-6">
              <Image
                src="/images/vp-icon.svg"
                alt=""
                width={16}
                height={16}
                className="opacity-40"
              />
            </div>
          </div>

          {/* Center diagram spanning 2 rows */}
          <div className="lg:row-span-2 flex items-center justify-center">
            <Image
              src="/images/scheduler.svg"
              alt="Scheduler diagram"
              width={400}
              height={500}
              className="w-full h-auto max-w-[360px]"
            />
          </div>

          {/* Top-right card */}
          <div className="border border-border/20 p-6 border-t-2 border-t-green-1 flex flex-col justify-between bg-white/60">
            <div>
              <h3 className="text-lg font-medium text-background mb-2">
                {scaleFeatures[1].title}
              </h3>
              <p className="text-background/70 text-sm leading-relaxed">
                {scaleFeatures[1].description}
              </p>
            </div>
            <div className="mt-6">
              <Image
                src="/images/vp-icon.svg"
                alt=""
                width={16}
                height={16}
                className="opacity-40"
              />
            </div>
          </div>

          {/* Bottom-left card */}
          <div className="border border-border/20 p-6 border-t-2 border-t-green-1 flex flex-col justify-between bg-white/60">
            <div>
              <h3 className="text-lg font-medium text-background mb-2">
                {scaleFeatures[2].title}
              </h3>
              <p className="text-background/70 text-sm leading-relaxed">
                {scaleFeatures[2].description}
              </p>
            </div>
            <div className="mt-6">
              <Image
                src="/images/vp-icon.svg"
                alt=""
                width={16}
                height={16}
                className="opacity-40"
              />
            </div>
          </div>

          {/* Bottom-right card */}
          <div className="border border-border/20 p-6 border-t-2 border-t-green-1 flex flex-col justify-between bg-white/60">
            <div>
              <h3 className="text-lg font-medium text-background mb-2">
                {scaleFeatures[3].title}
              </h3>
              <p className="text-background/70 text-sm leading-relaxed">
                {scaleFeatures[3].description}
              </p>
            </div>
            <div className="mt-6">
              <Image
                src="/images/vp-icon.svg"
                alt=""
                width={16}
                height={16}
                className="opacity-40"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  5. BENCHMARK                                                      */
/* ------------------------------------------------------------------ */

function BenchmarkSection() {
  return (
    <section className="bg-background">
      <div className="max-w-[1400px] mx-auto px-6 py-16 md:py-24">
        <div className="border border-border overflow-hidden">
          <div className="grid md:grid-cols-5 gap-0">
            {/* Left — animated CTA lines graphic */}
            <div className="md:col-span-2 relative overflow-hidden bg-[#1a1b18]">
              {/* Scrolling lines */}
              <div className="absolute inset-0 flex overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/cta-lines.svg"
                  alt=""
                  className="cta-lines-image"
                />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/cta-lines.svg"
                  alt=""
                  className="cta-lines-image"
                />
              </div>
              {/* Logo overlay */}
              <div className="relative z-10 flex items-center justify-center w-full h-full min-h-[280px]">
                <Image
                  src="/images/cta-logo.svg"
                  alt=""
                  width={120}
                  height={120}
                  className="opacity-30 mix-blend-soft-light"
                />
              </div>
            </div>

            {/* Right — text content */}
            <div className="md:col-span-3 p-8 md:p-12 flex flex-col justify-center">
              <p className="font-mono text-xs text-muted uppercase tracking-wider mb-6">
                &quot;Benchmark setup: 2 vCPU / ~4 GB sandboxes, 3 runs.&quot;
              </p>

              <h2 className="text-3xl md:text-4xl font-medium mb-6 max-w-xl text-foreground">
                Built for workloads that hit disks
              </h2>
              <p className="text-muted text-base leading-relaxed mb-8 max-w-lg">
                In our published SQLite benchmark across Tensorlake, Vercel,
                E2B, Daytona, and Modal, Tensorlake was the fastest across
                default, fsync, and large-dataset runs.
              </p>

              <div className="mb-8">
                <DocButton href="https://github.com/tensorlakeai/sandbox-sqlite-bench">
                  VIEW BENCHMARK
                </DocButton>
              </div>

              <div className="flex flex-wrap gap-4">
                {[
                  "FASTEST IN DEFAULT",
                  "FASTEST IN SYNC",
                  "FASTEST IN LARGE",
                ].map((badge) => (
                  <span
                    key={badge}
                    className="flex items-center gap-2 font-mono text-xs text-muted uppercase tracking-wider"
                  >
                    <Image
                      src="/images/bolt-icon.svg"
                      alt=""
                      width={12}
                      height={12}
                      className="opacity-60"
                    />
                    {badge}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  6. BYOC                                                           */
/* ------------------------------------------------------------------ */

const byocFeatures = [
  {
    icon: "/images/ms-icon.svg",
    title: "BYOC is scale and control",
    description:
      "Run sandboxes and applications in your own cloud or private environment when you need lower egress, stricter network boundaries, dedicated capacity, or more predictable performance.",
  },
  {
    icon: "/images/ms-icon.svg",
    title: "Security and network boundaries",
    description:
      "Keep code and data inside your preferred cloud boundary when shared SaaS deployment is no longer acceptable.",
  },
  {
    icon: "/images/ms-icon.svg",
    title: "Performance and latency control",
    description:
      "Keep compute closer to your data and tighten the runtime behavior for latency-sensitive agent workloads.",
  },
  {
    icon: "/images/ms-icon.svg",
    title: "Cost and reserved capacity",
    description:
      "Move from usage-based hosted infrastructure to capacity you can plan, reserve, and operate more predictably.",
  },
];

function BYOCSection() {
  return (
    <section className="bg-background">
      <div className="max-w-[1400px] mx-auto px-6 py-16 md:py-24">
        <SectionLabel>FOR TEAMS OUTGROWING SAAS</SectionLabel>
        <h2 className="text-3xl md:text-5xl font-medium mb-8 max-w-2xl text-foreground">
          Bring Tensorlake Into Your Cloud
        </h2>

        {/* 3-column grid: left cards, center diagram, right cards */}
        <div className="grid lg:grid-cols-3 gap-4">
          {/* Left column */}
          <div className="flex flex-col gap-4">
            {byocFeatures.slice(0, 2).map((f, i) => (
              <div
                key={i}
                className="border border-border p-6 flex flex-col justify-between flex-1"
              >
                <div>
                  <h3 className="font-mono text-sm uppercase tracking-wider font-medium text-foreground mb-3">
                    {f.title}
                  </h3>
                  <p className="text-muted text-sm leading-relaxed">
                    {f.description}
                  </p>
                </div>
                <div className="mt-6">
                  <Image
                    src="/images/vp-icon.svg"
                    alt=""
                    width={16}
                    height={16}
                    className="opacity-40"
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Center diagram */}
          <div className="flex items-center justify-center">
            <Image
              src="/images/byoc.svg"
              alt="BYOC architecture diagram"
              width={400}
              height={500}
              className="w-full h-auto max-w-[360px]"
            />
          </div>

          {/* Right column */}
          <div className="flex flex-col gap-4">
            {byocFeatures.slice(2, 4).map((f, i) => (
              <div
                key={i}
                className="border border-border p-6 flex flex-col justify-between flex-1"
              >
                <div>
                  <h3 className="font-mono text-sm uppercase tracking-wider font-medium text-foreground mb-3">
                    {f.title}
                  </h3>
                  <p className="text-muted text-sm leading-relaxed">
                    {f.description}
                  </p>
                </div>
                <div className="mt-6">
                  <Image
                    src="/images/vp-icon.svg"
                    alt=""
                    width={16}
                    height={16}
                    className="opacity-40"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  7. TESTIMONIALS                                                   */
/* ------------------------------------------------------------------ */

const testimonials = [
  {
    quote:
      "With Tensorlake, we\u2019ve been able to handle complex document parsing and data formats that many other providers don\u2019t support natively, at a throughput that significantly improves our application\u2019s UX. Beyond the technology, the team\u2019s responsiveness stands out, they quickly iterate on our feedback and continuously expand the model\u2019s capabilities.",
    name: "Vincent Di Pietro",
    role: "Founder, Novis AI",
    image: "/images/headshot-vincent.png",
  },
  {
    quote:
      "At SIXT, we\u2019re building AI-powered experiences for millions of customers while managing the complexity of enterprise-scale data. TensorLake gives us the foundation we need\u2014reliable document ingestion that runs securely in our VPC to power our generative AI initiatives.",
    name: "Boyan Dimitrov",
    role: "CTO, Sixt",
    image: "/images/headshot-boyan.png",
  },
  {
    quote:
      "Tensorlake enabled us to avoid building and operating an in-house OCR pipeline by providing a robust, scalable OCR and document ingestion layer with excellent accuracy and feature coverage. Ongoing improvements to the platform, combined with strong technical support, make it a dependable foundation for our scientific document workflows.",
    name: "Yaroslav Sklabinskyi",
    role: "Principal Software Engineer, Reliant AI",
    image: "/images/headshot-yaroslav.png",
  },
  {
    quote:
      "For BindHQ customers, the integration with Tensorlake represents a shift from manual data handling to intelligent automation, helping insurance businesses operate with greater precision, and responsiveness across a variety of transactions",
    name: "Cristian Joe",
    role: "CEO @ BindHQ",
    image: "/images/headshot-cristian.jpeg",
  },
  {
    quote:
      "Tensorlake let us ship faster and stay reliable from day one. Complex stateful AI workloads that used to require serious infra engineering are now just long-running functions. As we scale, that means we can stay lean\u2014building product, not managing infrastructure.",
    name: "Arpan Bhattacharya",
    role: "CEO, The Intelligent Search Company",
    image: "/images/headshot-arpan.jpeg",
  },
];

function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const t = testimonials[activeIndex];

  return (
    <section className="bg-[#efefef]">
      <div className="max-w-[1400px] mx-auto px-6 py-16 md:py-24">
        <div className="grid md:grid-cols-[1fr_2fr] gap-12 items-start">
          {/* Left — label + subtitle */}
          <div className="pt-4">
            <div className="flex items-center gap-2 mb-4">
              <Image
                src="/images/green-sq-3.svg"
                alt=""
                width={10}
                height={10}
                className="flex-shrink-0"
              />
              <span className="font-mono text-xs uppercase tracking-wider text-background">
                TRUSTED BY PRO DEVS GLOBALLY
              </span>
            </div>
            <p className="text-background/70 text-sm leading-relaxed max-w-xs">
              Tensorlake is the Agentic Compute Runtime the durable serverless
              platform that runs Agents at scale.
            </p>
          </div>

          {/* Right — quote card + dots */}
          <div className="flex gap-6 items-start">
            <div className="flex-1 bg-white p-8 md:p-10">
              <p className="text-xl md:text-2xl font-medium text-background leading-snug mb-8">
                &ldquo;{t.quote}&rdquo;
              </p>
              <div className="border-t border-border/20 pt-6 flex items-center gap-3">
                <Image
                  src={t.image}
                  alt={t.name}
                  width={40}
                  height={40}
                  className="rounded-full object-cover w-10 h-10"
                />
                <div>
                  <p className="text-background text-sm font-medium">
                    {t.name}
                  </p>
                  <p className="font-mono text-xs text-background/60 uppercase tracking-wider">
                    {t.role}
                  </p>
                </div>
              </div>
            </div>

            {/* Navigation dots */}
            <div className="flex flex-col gap-2.5 pt-4">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActiveIndex(i)}
                  className={`w-2.5 h-2.5 rounded-sm transition-colors ${
                    i === activeIndex
                      ? "bg-background"
                      : "border border-background/30 hover:border-background/60"
                  }`}
                  aria-label={`View testimonial ${i + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  PAGE                                                              */
/* ------------------------------------------------------------------ */

export default function Home() {
  return (
    <>
      <HeroSection />
      <FeatureCardsSection />
      <UseCasesSection />
      <ScaleSection />
      <BenchmarkSection />
      <BYOCSection />
      <TestimonialsSection />
    </>
  );
}
