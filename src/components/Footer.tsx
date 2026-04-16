import Link from "next/link";
import Image from "next/image";

const footerLinks = {
  COMPANY: [
    { label: "Blog", href: "/blog" },
    { label: "Pricing", href: "/pricing" },
    { label: "Careers", href: "/careers" },
    { label: "Documentation", href: "https://docs.tensorlake.ai/introduction" },
    { label: "Contact Sales", href: "https://calendly.com/diptanu-tensorlake/30min" },
  ],
  DEVELOPERS: [
    { label: "Changelog", href: "/changelog" },
    { label: "Status Page", href: "https://status.tensorlake.ai/" },
  ],
  SOCIAL: [
    { label: "Twitter", href: "https://x.com/tensorlake" },
    { label: "Slack", href: "https://tensorlakecloud.slack.com/join/shared_invite/zt-32fq4nmib-gO0OM5RIar3zLOBm~ZGqKg#/shared-invite/email" },
    { label: "LinkedIn", href: "https://www.linkedin.com/company/tensorlake/" },
    { label: "GitHub", href: "https://github.com/tensorlakeai" },
    { label: "Bluesky", href: "https://bsky.app/profile/tensorlake.ai" },
  ],
  LEGAL: [
    { label: "Terms and Conditions", href: "/legal/terms-and-conditions" },
    { label: "Privacy Policy", href: "/legal/privacy" },
    { label: "DPA", href: "/legal/dpa" },
  ],
};

export function Footer() {
  return (
    <footer className="bg-background">
      {/* CTA Section */}
      <div className="border-t border-border">
        <div className="max-w-[1400px] mx-auto px-6 py-16 md:py-24">
          <p className="font-mono text-sm text-muted uppercase tracking-wider mb-2">
            The Infrastructure Layer for Agents
          </p>
          <h2 className="text-3xl md:text-5xl font-medium text-foreground">
            Ship Agents Faster With Tensorlake
          </h2>
        </div>
      </div>

      {/* Links */}
      <div className="border-t border-border">
        <div className="max-w-[1400px] mx-auto px-6 py-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {Object.entries(footerLinks).map(([category, links]) => (
              <div key={category}>
                <h4 className="font-mono text-xs text-muted mb-4 uppercase tracking-wider">
                  {category}
                </h4>
                <ul className="space-y-2">
                  {links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="font-mono text-sm text-foreground hover:text-green-1 transition-colors"
                        {...(link.href.startsWith("http")
                          ? { target: "_blank", rel: "noopener noreferrer" }
                          : {})}
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="max-w-[1400px] mx-auto px-6 pb-6 pt-12">
        <p className="font-mono text-xs text-green-1">
          [ TENSORLAKE INC. ] HQ: SF / TEAM: GLOBAL_
        </p>
      </div>

      {/* Green barcode footer decoration */}
      <div className="w-full overflow-hidden flex">
        {Array.from({ length: 4 }).map((_, i) => (
          <Image
            key={i}
            src="/images/footer-lines.svg"
            alt=""
            width={710}
            height={325}
            className="w-1/4 h-auto flex-shrink-0"
          />
        ))}
      </div>
    </footer>
  );
}
