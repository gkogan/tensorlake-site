"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background">
      <div className="max-w-[1400px] mx-auto flex items-center justify-between px-6 h-12">
        {/* Left: Logo + nav links */}
        <div className="flex items-center gap-6">
          <Link href="/" className="flex-shrink-0">
            <Image
              src="/images/logo.svg"
              alt="Tensorlake"
              width={115}
              height={21}
            />
          </Link>

          <div className="hidden md:flex items-center gap-5">
            <NavLink href="/blog">BLOG</NavLink>
            <NavLink href="/pricing">PRICING</NavLink>
            <NavLink href="https://docs.tensorlake.ai/introduction" external>
              DOCS
            </NavLink>
          </div>
        </div>

        {/* Right: CTA buttons */}
        <div className="hidden md:flex items-center gap-3">
          <Link
            href="https://cloud.tensorlake.ai/login"
            className="font-mono text-xs text-foreground border border-border rounded px-4 py-1.5 hover:border-foreground/50 transition-colors uppercase tracking-wider"
          >
            Log in
          </Link>
          <Link
            href="https://calendly.com/diptanu-tensorlake/30min"
            className="font-mono text-xs text-green-1 bg-green-1/10 border border-green-1 rounded px-4 py-1.5 hover:bg-green-1/20 transition-colors flex items-center gap-2 uppercase tracking-wider"
          >
            Book a Demo
            <ArrowIcon />
          </Link>
        </div>

        {/* Mobile menu button */}
        <button
          className="md:hidden p-2"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          <Image
            src={mobileOpen ? "/images/menu-close.svg" : "/images/menu-open.svg"}
            alt="Menu"
            width={24}
            height={24}
          />
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden border-t border-border bg-background px-6 py-4 space-y-3">
          <Link
            href="/blog"
            className="block font-mono text-xs text-muted uppercase tracking-wider py-2"
            onClick={() => setMobileOpen(false)}
          >
            Blog
          </Link>
          <Link
            href="/pricing"
            className="block font-mono text-xs text-muted uppercase tracking-wider py-2"
            onClick={() => setMobileOpen(false)}
          >
            Pricing
          </Link>
          <Link
            href="https://docs.tensorlake.ai/introduction"
            className="block font-mono text-xs text-muted uppercase tracking-wider py-2"
          >
            Docs
          </Link>
          <div className="pt-3 border-t border-border flex gap-3">
            <Link
              href="https://cloud.tensorlake.ai/login"
              className="font-mono text-xs text-foreground border border-border rounded px-4 py-1.5 uppercase tracking-wider"
            >
              Log in
            </Link>
            <Link
              href="https://calendly.com/diptanu-tensorlake/30min"
              className="font-mono text-xs text-green-1 bg-green-1/10 border border-green-1 rounded px-4 py-1.5 uppercase tracking-wider"
            >
              Book a Demo
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}

function NavLink({
  href,
  children,
  external,
}: {
  href: string;
  children: React.ReactNode;
  external?: boolean;
}) {
  const props = external
    ? { target: "_blank" as const, rel: "noopener noreferrer" }
    : {};
  return (
    <Link
      href={href}
      className="font-mono text-xs text-muted hover:text-foreground transition-colors uppercase tracking-wider"
      {...props}
    >
      {children}
    </Link>
  );
}

function ArrowIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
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
