"use client";

import { useState } from "react";
import Link from "next/link";

/* ------------------------------------------------------------------ */
/*  Data                                                               */
/* ------------------------------------------------------------------ */

const PLANS = ["Free", "On-Demand", "Pro", "Enterprise"] as const;
type Plan = (typeof PLANS)[number];

/* ---------- Pricing cards ---------- */

interface PricingRow {
  label: string;
  isSectionHeader?: boolean;
  values: Record<Plan, string>;
}

const pricingRows: PricingRow[] = [
  {
    label: "Tensorlake Platform",
    isSectionHeader: true,
    values: { Free: "", "On-Demand": "", Pro: "", Enterprise: "" },
  },
  {
    label: "Base Fee",
    values: {
      Free: "Free",
      "On-Demand": "Free",
      Pro: "$250/Month",
      Enterprise: "Custom Quote",
    },
  },
  {
    label: "Sandboxes",
    isSectionHeader: true,
    values: { Free: "", "On-Demand": "", Pro: "", Enterprise: "" },
  },
  {
    label: "Observability",
    values: {
      Free: "check",
      "On-Demand": "check",
      Pro: "check",
      Enterprise: "check",
    },
  },
  {
    label: "Concurrent Sandboxes",
    values: {
      Free: "2",
      "On-Demand": "100",
      Pro: "1,000",
      Enterprise: "Custom Quote",
    },
  },
  {
    label: "1 CPU core",
    values: {
      Free: "--",
      "On-Demand": "$0.05/hr",
      Pro: "$0.03/hr",
      Enterprise: "Custom Quote",
    },
  },
  {
    label: "1GB RAM",
    values: {
      Free: "--",
      "On-Demand": "$0.015/hr",
      Pro: "$0.009/hr",
      Enterprise: "Custom Quote",
    },
  },
  {
    label: "Storage",
    values: {
      Free: "--",
      "On-Demand": "$0.0002/GB",
      Pro: "$0.0001/GB",
      Enterprise: "Custom Quote",
    },
  },
];

/* ---------- Feature comparison ---------- */

interface FeatureSection {
  section: string;
  rows: {
    label: string;
    values: Record<Plan, string>;
  }[];
}

const featureSections: FeatureSection[] = [
  {
    section: "Sandboxes",
    rows: [
      {
        label: "Code sandboxes",
        values: {
          Free: "check",
          "On-Demand": "check",
          Pro: "check",
          Enterprise: "check",
        },
      },
      {
        label: "Concurrent sandboxes",
        values: {
          Free: "2",
          "On-Demand": "100",
          Pro: "1,000",
          Enterprise: "CUSTOM",
        },
      },
      {
        label: "CPU per sandbox",
        values: {
          Free: "2 cores",
          "On-Demand": "Configurable",
          Pro: "Configurable",
          Enterprise: "CUSTOM",
        },
      },
      {
        label: "RAM",
        values: {
          Free: "4GB",
          "On-Demand": "Configurable",
          Pro: "Configurable",
          Enterprise: "Configurable",
        },
      },
      {
        label: "Disk",
        values: {
          Free: "30GB",
          "On-Demand": "Configurable",
          Pro: "Configurable",
          Enterprise: "Configurable",
        },
      },
      {
        label: "Session length",
        values: {
          Free: "1HR",
          "On-Demand": "1HR",
          Pro: "24HRS",
          Enterprise: "CUSTOM",
        },
      },
      {
        label: "Snapshot / suspend & resume",
        values: {
          Free: "--",
          "On-Demand": "--",
          Pro: "check",
          Enterprise: "check",
        },
      },
      {
        label: "GPU Sandboxes",
        values: {
          Free: "--",
          "On-Demand": "--",
          Pro: "--",
          Enterprise: "check",
        },
      },
    ],
  },
  {
    section: "Agents and Workflow Engine",
    rows: [
      {
        label: "Serverless Agent Runtime",
        values: {
          Free: "check",
          "On-Demand": "check",
          Pro: "check",
          Enterprise: "check",
        },
      },
      {
        label: "Data Ingestion Queue",
        values: {
          Free: "100MB",
          "On-Demand": "1TB",
          Pro: "1TB",
          Enterprise: "1TB",
        },
      },
      {
        label: "Concurrent Functions",
        values: {
          Free: "2",
          "On-Demand": "100",
          Pro: "Unlimited",
          Enterprise: "Unlimited",
        },
      },
      {
        label: "Code Sandboxes",
        values: {
          Free: "check",
          "On-Demand": "check",
          Pro: "check",
          Enterprise: "check",
        },
      },
      {
        label: "Durable Execution",
        values: {
          Free: "check",
          "On-Demand": "check",
          Pro: "check",
          Enterprise: "check",
        },
      },
      {
        label: "GPUs",
        values: {
          Free: "--",
          "On-Demand": "--",
          Pro: "check",
          Enterprise: "check",
        },
      },
    ],
  },
  {
    section: "World-class Support",
    rows: [
      {
        label: "24x7 Priority Slack and Email Support",
        values: {
          Free: "--",
          "On-Demand": "check",
          Pro: "check",
          Enterprise: "check",
        },
      },
      {
        label: "Escalation",
        values: {
          Free: "--",
          "On-Demand": "BEST EFFORT",
          Pro: "P1 SLA 24 hour",
          Enterprise: "P1 SLA 1 hour",
        },
      },
    ],
  },
  {
    section: "Security",
    rows: [
      {
        label: "Encrypted Storage",
        values: {
          Free: "check",
          "On-Demand": "check",
          Pro: "check",
          Enterprise: "check",
        },
      },
      {
        label: "Compliance",
        values: {
          Free: "SOC2",
          "On-Demand": "SOC2",
          Pro: "HIPAA + SOC2",
          Enterprise: "HIPAA + SOC2",
        },
      },
      {
        label: "Data Retention",
        values: {
          Free: "7d",
          "On-Demand": "7d",
          Pro: "30d",
          Enterprise: "30d",
        },
      },
      {
        label: "RBAC",
        values: {
          Free: "--",
          "On-Demand": "--",
          Pro: "check",
          Enterprise: "check",
        },
      },
      {
        label: "SSO / SAML",
        values: {
          Free: "--",
          "On-Demand": "--",
          Pro: "--",
          Enterprise: "check",
        },
      },
      {
        label: "In-VPC deployment",
        values: {
          Free: "--",
          "On-Demand": "--",
          Pro: "--",
          Enterprise: "check",
        },
      },
    ],
  },
  {
    section: "Onboarding",
    rows: [
      {
        label: "Setup",
        values: {
          Free: "Self-Serve",
          "On-Demand": "Self-Serve",
          Pro: "Onboarding Call",
          Enterprise: "White Glove",
        },
      },
      {
        label: "Optimization",
        values: {
          Free: "--",
          "On-Demand": "--",
          Pro: "--",
          Enterprise: "Dedicated SA",
        },
      },
      {
        label: "Training",
        values: {
          Free: "--",
          "On-Demand": "--",
          Pro: "--",
          Enterprise: "Customized",
        },
      },
    ],
  },
];

/* ---------- FAQ ---------- */

const faqs = [
  {
    question: "What is a Tensorlake Credit?",
    answer:
      "Everytime you use a Tensorlake API to process documents or your applications runs on our serverless platform you consume a Tensorlake credit. 1 credit is worth $0.01.",
  },
  {
    question: "Is there a Free Trial?",
    answer:
      "You can get API access right away by starting off on our On-Demand tier, pay-as-you-go plan.",
  },
  {
    question: "Is Tensorlake HIPAA and SOC2 compliant?",
    answer:
      "Yes, we are HIPAA compliant and offer BAAs on our Pro tier or above. We also offer on-premises/BYOC deployment solutions for enterprise customers with strict data privacy or compliance requirements.",
  },
  {
    question:
      "Can Tensorlake parse documents in languages other than English?",
    answer:
      "Yes. Our OCR engine is natively multilingual. We also support rotated documents, checkboxes, equations, and more.",
  },
  {
    question: "I have a question, who can I chat with?",
    answer:
      "Please email support@tensorlake.ai and our founder will reach out to you directly!",
  },
];

/* ---------- Testimonials ---------- */

const testimonials = [
  {
    quote:
      "With Tensorlake, we\u2019ve been able to handle complex document parsing and data formats that many other providers don\u2019t support natively, at a throughput that significantly improves our application\u2019s UX. Beyond the technology, the team\u2019s responsiveness stands out, they quickly iterate on our feedback and continuously expand the model\u2019s capabilities.",
    author: "Vincent Di Pietro",
    role: "Founder, Novis AI",
  },
  {
    quote:
      "At SIXT, we\u2019re building AI-powered experiences for millions of customers while managing the complexity of enterprise-scale data. TensorLake gives us the foundation we need\u2014reliable document ingestion that runs securely in our VPC to power our generative AI initiatives.",
    author: "Boyan Dimitrov",
    role: "CTO, Sixt",
  },
  {
    quote:
      "Tensorlake enabled us to avoid building and operating an in-house OCR pipeline by providing a robust, scalable OCR and document ingestion layer with excellent accuracy and feature coverage. Ongoing improvements to the platform, combined with strong technical support, make it a dependable foundation for our scientific document workflows.",
    author: "Yaroslav Sklabinskyi",
    role: "Principal Software Engineer, Reliant AI",
  },
  {
    quote:
      "For BindHQ customers, the integration with Tensorlake represents a shift from manual data handling to intelligent automation, helping insurance businesses operate with greater precision, and responsiveness across a variety of transactions",
    author: "Cristian Joe",
    role: "CEO @ BindHQ",
  },
  {
    quote:
      "Tensorlake let us ship faster and stay reliable from day one. Complex stateful AI workloads that used to require serious infra engineering are now just long-running functions. As we scale, that means we can stay lean\u2014building product, not managing infrastructure.",
    author: "Arpan Bhattacharya",
    role: "CEO, The Intelligent Search Company",
  },
];

/* ------------------------------------------------------------------ */
/*  Helper components                                                  */
/* ------------------------------------------------------------------ */

function CheckIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 18 18"
      fill="none"
      className={`inline-block ${className}`}
    >
      <path
        d="M4 9.5L7.5 13L14 5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function CellValue({ value }: { value: string }) {
  if (value === "check") {
    return <CheckIcon className="text-green-1" />;
  }
  if (value === "--") {
    return <span className="text-muted">--</span>;
  }
  return <span className="font-mono text-sm">{value}</span>;
}

function FAQItem({
  question,
  answer,
}: {
  question: string;
  answer: string;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className="border-b border-border">
      <button
        onClick={() => setOpen(!open)}
        className="flex w-full items-center justify-between py-5 text-left transition-colors hover:text-green-1"
      >
        <span className="text-base md:text-lg font-medium pr-4">
          {question}
        </span>
        <span className="flex-shrink-0 text-muted text-xl leading-none">
          {open ? (
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path
                d="M4 10H16"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          ) : (
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path
                d="M10 4V16M4 10H16"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          )}
        </span>
      </button>
      {open && (
        <div className="pb-5 text-muted text-sm md:text-base leading-relaxed max-w-2xl">
          {answer}
        </div>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Page                                                               */
/* ------------------------------------------------------------------ */

export default function PricingPage() {
  return (
    <div>
      {/* ── Hero ─────────────────────────────────────────────────── */}
      <section className="grid-bg pt-12">
        <div className="max-w-[1400px] mx-auto px-6 py-20 md:py-32">
          <p className="font-mono text-xs text-muted uppercase tracking-wider mb-4">
            OUR PRICING
          </p>
          <h1 className="text-4xl md:text-5xl font-medium max-w-2xl">
            Find a plan to power your agentic solution.
          </h1>
        </div>
      </section>

      {/* ── Pricing Cards ────────────────────────────────────────── */}
      <section className="bg-background">
        <div className="max-w-[1400px] mx-auto px-6 py-20 md:py-32">
          {/* Plan header row */}
          <div className="grid grid-cols-[1.5fr_repeat(4,1fr)] gap-px bg-border overflow-hidden">
            <div className="bg-surface px-4 py-4" />
            {PLANS.map((plan) => (
              <div
                key={plan}
                className="bg-surface px-4 py-4 text-center"
              >
                <p className="font-mono text-sm font-medium text-foreground">
                  {plan}
                </p>
              </div>
            ))}
          </div>

          {/* Rows */}
          {pricingRows.map((row, i) => {
            if (row.isSectionHeader) {
              return (
                <div
                  key={row.label}
                  className="grid grid-cols-[1.5fr_repeat(4,1fr)] gap-px bg-border"
                >
                  <div className="col-span-5 bg-green-1/10 px-4 py-2.5">
                    <span className="font-mono text-xs text-green-1 uppercase tracking-wider">
                      {row.label}
                    </span>
                  </div>
                </div>
              );
            }

            return (
              <div
                key={row.label}
                className="grid grid-cols-[1.5fr_repeat(4,1fr)] gap-px bg-border"
              >
                <div
                  className={`px-4 py-3 text-sm ${
                    i % 2 === 0 ? "bg-background" : "bg-surface"
                  }`}
                >
                  {row.label}
                </div>
                {PLANS.map((plan) => (
                  <div
                    key={plan}
                    className={`px-4 py-3 text-center ${
                      i % 2 === 0 ? "bg-background" : "bg-surface"
                    }`}
                  >
                    <CellValue value={row.values[plan]} />
                  </div>
                ))}
              </div>
            );
          })}

          {/* CTA row */}
          <div className="grid grid-cols-[1.5fr_repeat(4,1fr)] gap-px bg-border  overflow-hidden">
            <div className="bg-surface px-4 py-4" />
            {PLANS.map((plan) => (
              <div
                key={plan}
                className="bg-surface px-4 py-4 flex items-center justify-center"
              >
                <Link
                  href={
                    plan === "Enterprise"
                      ? "https://calendly.com/diptanu-tensorlake/30min"
                      : "https://cloud.tensorlake.ai/login"
                  }
                  className="font-mono text-xs text-green-1 border border-green-1 px-4 py-2 hover:bg-green-1/10 transition-colors"
                >
                  {plan === "Enterprise" ? "Contact Sales" : "Get Started"}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Features Comparison ──────────────────────────────────── */}
      <section className="bg-background border-t border-border">
        <div className="max-w-[1400px] mx-auto px-6 py-20 md:py-32">
          <p className="font-mono text-xs text-muted uppercase tracking-wider mb-4">
            COMPARE PLANS
          </p>
          <h2 className="text-3xl md:text-4xl font-medium mb-12">
            Discover the right features for you
          </h2>

          {/* Responsive table wrapper */}
          <div className="overflow-x-auto -mx-6 px-6">
            <div className="min-w-[700px]">
              {/* Sticky header */}
              <div className="sticky top-14 z-10 grid grid-cols-[1.5fr_repeat(4,1fr)] gap-px bg-border overflow-hidden">
                <div className="bg-background px-4 py-3">
                  <span className="font-mono text-xs text-muted uppercase">
                    Feature
                  </span>
                </div>
                {PLANS.map((plan) => (
                  <div
                    key={plan}
                    className="bg-background px-4 py-3 text-center"
                  >
                    <span className="font-mono text-sm font-medium">
                      {plan}
                    </span>
                  </div>
                ))}
              </div>

              {/* Sections */}
              {featureSections.map((section) => (
                <div key={section.section}>
                  {/* Section header */}
                  <div className="grid grid-cols-[1.5fr_repeat(4,1fr)] gap-px bg-border">
                    <div className="col-span-5 bg-green-1/10 px-4 py-2.5">
                      <span className="font-mono text-xs text-green-1 uppercase tracking-wider">
                        {section.section}
                      </span>
                    </div>
                  </div>

                  {/* Rows */}
                  {section.rows.map((row, i) => (
                    <div
                      key={row.label}
                      className="grid grid-cols-[1.5fr_repeat(4,1fr)] gap-px bg-border"
                    >
                      <div
                        className={`px-4 py-3 text-sm ${
                          i % 2 === 0 ? "bg-background" : "bg-surface"
                        }`}
                      >
                        {row.label}
                      </div>
                      {PLANS.map((plan) => (
                        <div
                          key={plan}
                          className={`px-4 py-3 text-center ${
                            i % 2 === 0 ? "bg-background" : "bg-surface"
                          }`}
                        >
                          <CellValue value={row.values[plan]} />
                        </div>
                      ))}
                    </div>
                  ))}
                </div>
              ))}

              {/* Bottom border */}
              <div className="h-px bg-border " />
            </div>
          </div>
        </div>
      </section>

      {/* ── FAQ ──────────────────────────────────────────────────── */}
      <section className="bg-background border-t border-border">
        <div className="max-w-[1400px] mx-auto px-6 py-20 md:py-32">
          <p className="font-mono text-xs text-muted uppercase tracking-wider mb-4">
            SUPPORT &amp; INFO
          </p>
          <h2 className="text-3xl md:text-4xl font-medium mb-12">
            Frequently asked questions
          </h2>

          <div className="max-w-3xl">
            {faqs.map((faq) => (
              <FAQItem
                key={faq.question}
                question={faq.question}
                answer={faq.answer}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ── Testimonials ─────────────────────────────────────────── */}
      <section className="bg-background border-t border-border overflow-hidden">
        <div className="max-w-[1400px] mx-auto px-6 pt-20 md:pt-32 pb-6">
          <p className="font-mono text-xs text-muted uppercase tracking-wider mb-4">
            TRUSTED BY PRO DEVS GLOBALLY
          </p>
        </div>

        <div className="relative pb-20 md:pb-32">
          {/* Fade edges */}
          <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-16 z-10 bg-gradient-to-r from-background to-transparent" />
          <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-16 z-10 bg-gradient-to-l from-background to-transparent" />

          {/* Scrolling row */}
          <div className="flex gap-6 overflow-x-auto px-6 pb-4 scrollbar-hide">
            {testimonials.map((t) => (
              <div
                key={t.author}
                className="flex-shrink-0 w-[360px] bg-surface border border-border p-6 flex flex-col justify-between"
              >
                <p className="text-sm leading-relaxed text-foreground mb-6">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div>
                  <p className="font-mono text-sm font-medium text-foreground">
                    {t.author}
                  </p>
                  <p className="font-mono text-xs text-muted">{t.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
