import {
  ArrowUp,
  ArrowUpRight,
  Aperture,
} from "lucide-react";

const links = [
  { label: "Showreel", href: "#showreel" },
  { label: "Ad Vault", href: "#vault" },
  { label: "Process", href: "#process" },
  { label: "Packages", href: "#packages" },
  { label: "Contact", href: "#contact" },
];

export function Footer() {
  const webStudio =
    process.env.NEXT_PUBLIC_WEB_STUDIO_URL ||
    "#website-bundle";

  return (
    <footer className="border-t border-white/[0.07] bg-[#060608]">
      <div className="studio-container">
        <div className="flex flex-col justify-between gap-10 py-12 lg:flex-row lg:items-center">
          <div>
            <a
              href="#showreel"
              className="inline-flex items-center gap-2"
            >
              <Aperture
                size={24}
                className="text-primary"
              />

              <span className="text-2xl font-extrabold tracking-[-0.065em]">
                AIDrops
              </span>

              <span className="rounded-md border border-primary/20 bg-primary/10 px-2 py-1 font-mono text-[9px] tracking-widest text-primary">
                STUDIO
              </span>
            </a>

            <p className="mt-3 text-sm text-muted-foreground">
              AI video advertising & commercial production.
            </p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap gap-x-6 gap-y-4"
          >
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm text-muted-foreground transition-colors hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <a
            href={webStudio}
            className="inline-flex items-center gap-2 text-sm font-semibold text-primary"
          >
            Explore Web Studio
            <ArrowUpRight size={16} />
          </a>
        </div>

        <div className="flex flex-col justify-between gap-5 border-t border-white/[0.06] py-7 sm:flex-row sm:items-center">
          <p className="font-mono text-[10px] tracking-wide text-muted-foreground">
            © {new Date().getFullYear()} AIDROPS STUDIO.
            ALL RIGHTS RESERVED.
          </p>

          <a
            href="#showreel"
            className="inline-flex items-center gap-2 font-mono text-[10px] tracking-widest text-muted-foreground transition-colors hover:text-primary"
          >
            BACK TO TOP
            <ArrowUp size={14} />
          </a>
        </div>
      </div>
    </footer>
  );
}
