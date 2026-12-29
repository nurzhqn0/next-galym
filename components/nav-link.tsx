"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

/** A menu link that marks itself on its own page and the pages under it. `section` overrides where that is. */
export function NavLink({ href, section = href, className, children }: { href: string; section?: string; className: string; children: React.ReactNode }) {
  const path = usePathname();
  return (
    <Link href={href} aria-current={path === section || path.startsWith(`${section}/`) ? "page" : undefined} className={className}>
      {children}
    </Link>
  );
}
