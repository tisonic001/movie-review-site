"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Home" },
  { href: "/reviews", label: "Rated and Reviewed" },
  { href: "/movies", label: "All Movies" },
];

export default function Nav() {
  const pathname = usePathname();

  return (
    <nav className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-5 py-5">
      <Link
        href="/"
        className="text-lg font-black uppercase tracking-widest text-lime-300"
      >
        Movie Review Site
      </Link>
      <div className="flex gap-6 text-sm font-semibold">
        {links.map((link) => {
          const active =
            link.href === "/"
              ? pathname === "/"
              : pathname.startsWith(link.href);

          return (
            <Link
              key={link.href}
              href={link.href}
              className={
                active
                  ? "text-lime-300 underline underline-offset-8"
                  : "text-stone-400 hover:text-stone-100"
              }
            >
              {link.label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}