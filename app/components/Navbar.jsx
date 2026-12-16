
"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

const menuItems = [
  { label: "Browse Jobs", href: "/job" },
  { label: "Companies", href: "/companies" },
  { label: "Pricing", href: "/pricing" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [user, setUser] = useState(null);
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    const checkUser = () => {
      setUser(localStorage.getItem("hireloopUser"));
    };

    checkUser();
    window.addEventListener("storage", checkUser);

    return () => window.removeEventListener("storage", checkUser);
  }, [pathname]);

  const isActive = (href) =>
    pathname === href || pathname.startsWith(href + "/");

  function handleSignOut() {
    localStorage.removeItem("hireloopUser");
    setUser(null);
    setIsOpen(false);
    router.push("/");
    router.refresh();
  }

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-black/80 backdrop-blur-md">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">

        <Link href="/" className="flex items-center text-2xl font-extrabold">
          <span className="text-blue-500">hire</span>
          <span className="text-orange-500">loop</span>
        </Link>

        <ul className="hidden items-center gap-8 md:flex">
          {menuItems.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className={`text-sm hover:text-white ${
                  isActive(item.href) ? "text-white font-semibold" : "text-gray-400"
                }`}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-4 md:flex">
          {user ? (
            <button
              onClick={handleSignOut}
              className="rounded-lg border border-red-500 px-4 py-2 text-sm text-red-400 hover:bg-red-500 hover:text-white"
            >
              Sign Out
            </button>
          ) : (
            <>
              <Link
                href="/login"
                className="text-sm font-medium text-indigo-400 hover:text-indigo-300"
              >
                Sign In
              </Link>

              <Link
                href="/signup"
                className="rounded-lg bg-indigo-500 px-4 py-2 text-sm text-white hover:bg-indigo-400"
              >
                Get Started
              </Link>
            </>
          )}
        </div>

        <div className="flex items-center gap-3 md:hidden">
          {!user && (
            <Link
              href="/signup"
              className="rounded-lg bg-indigo-500 px-3 py-2 text-sm text-white"
            >
              Get Started
            </Link>
          )}

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="flex h-10 w-10 items-center justify-center text-white"
            aria-label="Toggle menu"
          >
            ☰
          </button>
        </div>
      </nav>

      {isOpen && (
        <div className="border-t border-white/10 bg-black px-4 py-4 md:hidden">
          {menuItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setIsOpen(false)}
              className="block rounded-lg px-3 py-3 text-gray-300 hover:bg-white/5"
            >
              {item.label}
            </Link>
          ))}

          {user ? (
            <button
              onClick={handleSignOut}
              className="block w-full rounded-lg px-3 py-3 text-left text-red-400"
            >
              Sign Out
            </button>
          ) : (
            <Link
              href="/login"
              onClick={() => setIsOpen(false)}
              className="block rounded-lg px-3 py-3 text-indigo-400"
            >
              Sign In
            </Link>
          )}
        </div>
      )}
    </header>
  );
}
