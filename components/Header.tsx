'use client';

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { FormEvent, useState } from "react";

const NAV_LINKS = [
  { label: "Popular", href: "#popular" },
  { label: "Airing Today", href: "#airing-today" },
];

export default function Header() {
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [searchValue, setSearchValue] = useState("");
  const router = useRouter();

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (searchValue.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchValue.trim())}`);
      setSearchValue("");
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/5 bg-black/70 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-4">
        <Link href="/" className="text-xl font-semibold tracking-tight text-white">
          StoryBit<span className="text-brand">.</span>
        </Link>

        <nav className="hidden items-center gap-6 text-sm font-medium text-gray-200 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="transition hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <form onSubmit={handleSubmit} className="hidden sm:block">
            <label className="sr-only" htmlFor="global-search">
              Search titles
            </label>
            <input
              id="global-search"
              type="search"
              placeholder="Search TV shows..."
              className="w-48 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white placeholder-gray-400 transition placeholder:text-sm focus:border-white/20 focus:outline-none focus:ring-1 focus:ring-white/30 sm:w-64"
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
              aria-label="Search TV shows"
            />
          </form>

          <button
            type="button"
            aria-label="Toggle navigation"
            className="rounded-full border border-white/10 px-4 py-1 text-sm font-medium text-white transition hover:border-white/40 md:hidden"
            onClick={() => setIsMobileMenuOpen((prev) => !prev)}
          >
            Menu
          </button>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div className="border-t border-white/5 bg-black/90 px-6 py-4 md:hidden">
          <nav className="flex flex-col gap-3 text-sm text-gray-200">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="rounded-md px-2 py-1 transition hover:bg-white/5 hover:text-white"
              >
                {link.label}
              </a>
            ))}
            <Link
              href="/"
              onClick={() => setIsMobileMenuOpen(false)}
              className={`rounded-md px-2 py-1 transition hover:bg-white/5 ${
                pathname === "/" ? "text-white" : "text-gray-200"
              }`}
            >
              Home
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}

