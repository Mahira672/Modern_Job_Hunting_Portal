
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#08080b] text-white">

      {/* CTA SECTION */}
      <section className="relative overflow-hidden px-5 py-24 text-center">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(91,55,220,0.65),_transparent_65%)]" />

        <div className="relative z-10 mx-auto max-w-2xl">
          <h2 className="text-3xl font-bold leading-tight sm:text-5xl">
            Your next role is
            <br />
            already looking for you
          </h2>

          <p className="mt-5 text-sm text-gray-400">
            Build a profile in three minutes. The matches start arriving tomorrow morning.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              href="/signup"
              className="rounded-lg bg-white px-5 py-3 text-sm font-semibold text-black transition hover:bg-gray-200"
            >
              Create a free account
            </Link>

            <Link
              href="/pricing"
              className="rounded-lg border border-gray-700 px-5 py-3 text-sm text-white transition hover:bg-white/10"
            >
              View pricing
            </Link>
          </div>
        </div>
      </section>

      {/* FOOTER CONTENT */}
      <div className="mx-auto max-w-7xl px-6 pb-8 pt-10">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">

          {/* BRAND */}
          <div>
            <Link href="/" className="text-2xl font-extrabold">
              <span className="text-blue-500">hire</span>
              <span className="text-orange-500">loop</span>
            </Link>

            <p className="mt-4 max-w-xs text-sm leading-6 text-gray-500">
              The AI-native career platform. Built for people who take their work seriously.
            </p>
          </div>

          {/* PRODUCT */}
          <div>
            <h3 className="mb-5 text-sm font-semibold text-purple-400">
              Product
            </h3>
            <ul className="space-y-3 text-sm text-gray-500">
              <li><Link href="/jobs" className="hover:text-white">Job discovery</Link></li>
              <li><Link href="/jobs" className="hover:text-white">Worker AI</Link></li>
              <li><Link href="/companies" className="hover:text-white">Companies</Link></li>
              <li><Link href="/pricing" className="hover:text-white">Salary data</Link></li>
            </ul>
          </div>

          {/* NAVIGATION */}
          <div>
            <h3 className="mb-5 text-sm font-semibold text-purple-400">
              Navigations
            </h3>
            <ul className="space-y-3 text-sm text-gray-500">
              <li><Link href="#" className="hover:text-white">Help center</Link></li>
              <li><Link href="#" className="hover:text-white">Career library</Link></li>
              <li><Link href="#" className="hover:text-white">Contact</Link></li>
            </ul>
          </div>

          {/* RESOURCES */}
          <div>
            <h3 className="mb-5 text-sm font-semibold text-purple-400">
              Resources
            </h3>
            <ul className="space-y-3 text-sm text-gray-500">
              <li><Link href="#" className="hover:text-white">Brand Guideline</Link></li>
              <li><Link href="#" className="hover:text-white">Newsroom</Link></li>
            </ul>
          </div>
        </div>

        {/* BOTTOM */}
        <div className="mt-16 flex flex-col items-center justify-between gap-5 border-t border-white/10 pt-6 sm:flex-row">

          {/* SOCIAL LINKS */}
          <div className="flex items-center gap-3">
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook"
              className="flex h-9 w-9 items-center justify-center rounded-md bg-white/5 text-lg font-bold text-gray-400 hover:bg-blue-600 hover:text-white"
            >
              f
            </a>

            <a
              href="https://pinterest.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Pinterest"
              className="flex h-9 w-9 items-center justify-center rounded-md bg-white/5 text-sm font-bold text-gray-400 hover:bg-red-600 hover:text-white"
            >
              P
            </a>

            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="flex h-9 w-9 items-center justify-center rounded-md bg-white/5 text-sm font-bold text-gray-400 hover:bg-blue-700 hover:text-white"
            >
              in
            </a>
          </div>

          <p className="text-center text-xs text-gray-600">
            Copyright 2024 — Programming Hero
          </p>

          <div className="flex gap-4 text-xs text-gray-600">
            <Link href="#" className="hover:text-white">
              Terms &amp; Policy
            </Link>
            <Link href="#" className="hover:text-white">
              Privacy Guideline
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
