"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Overview" },
  { href: "/projects", label: "Projects" },
  { href: "/credentials", label: "Credentials" },
];

export default function NavBar() {
  const pathname = usePathname();

  return (
    <nav className="sticky top-0 z-40 flex justify-center border-b border-card-border bg-background/90 backdrop-blur">
      <div className="flex w-full max-w-3xl items-center justify-between px-6 py-4 sm:px-10">
        <span className="font-[family-name:var(--font-heading)] text-sm font-medium text-foreground">
          Darrel Jake T. Austria
        </span>
        <div className="flex gap-6 text-sm font-medium">
          {links.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={
                  active
                    ? "text-accent"
                    : "text-ink-muted transition-colors hover:text-foreground"
                }
              >
                {link.label}
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
