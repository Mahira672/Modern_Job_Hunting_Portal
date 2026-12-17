
"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Search,
  MapPin,
  Users,
  Briefcase,
  ArrowUpRight,
  Building2,
} from "lucide-react";

const companies = [
  {
    id: 1,
    name: "Google",
    industry: "Technology",
    location: "California, USA",
    employees: "100K+",
    jobs: 24,
    description: "Building helpful products and technology for everyone.",
    logo: "G",
    color: "bg-blue-600",
  },
  {
    id: 2,
    name: "Microsoft",
    industry: "Software",
    location: "Washington, USA",
    employees: "200K+",
    jobs: 18,
    description: "Empowering every person and organization on the planet.",
    logo: "M",
    color: "bg-sky-600",
  },
  {
    id: 3,
    name: "Spotify",
    industry: "Music & Technology",
    location: "Stockholm, Sweden",
    employees: "9K+",
    jobs: 12,
    description: "Connecting millions of creators with music lovers.",
    logo: "S",
    color: "bg-green-600",
  },
  {
    id: 4,
    name: "Airbnb",
    industry: "Travel & Technology",
    location: "San Francisco, USA",
    employees: "6K+",
    jobs: 15,
    description: "Creating a world where anyone can belong anywhere.",
    logo: "A",
    color: "bg-rose-600",
  },
  {
    id: 5,
    name: "Netflix",
    industry: "Entertainment",
    location: "California, USA",
    employees: "13K+",
    jobs: 9,
    description: "Entertaining the world with amazing stories.",
    logo: "N",
    color: "bg-red-600",
  },
  {
    id: 6,
    name: "Amazon",
    industry: "E-commerce",
    location: "Seattle, USA",
    employees: "1M+",
    jobs: 30,
    description: "Working hard to make customers' lives easier.",
    logo: "a",
    color: "bg-orange-600",
  },
];

const industries = [
  "All",
  "Technology",
  "Software",
  "Music & Technology",
  "Travel & Technology",
  "Entertainment",
  "E-commerce",
];

export default function CompaniesPage() {
  const [search, setSearch] = useState("");
  const [selectedIndustry, setSelectedIndustry] = useState("All");

  const filteredCompanies = companies.filter((company) => {
    const matchesSearch =
      company.name.toLowerCase().includes(search.toLowerCase()) ||
      company.industry.toLowerCase().includes(search.toLowerCase());

    const matchesIndustry =
      selectedIndustry === "All" ||
      company.industry === selectedIndustry;

    return matchesSearch && matchesIndustry;
  });

  return (
    <main className="min-h-screen bg-[#08080b] text-white">
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-white/10 px-5 py-20 text-center sm:py-28">
        <div className="absolute left-1/2 top-0 -z-0 h-72 w-72 -translate-x-1/2 rounded-full bg-indigo-600/20 blur-[120px]" />

        <div className="relative mx-auto max-w-4xl">
          <span className="mb-5 inline-block rounded-full border border-indigo-400/30 bg-indigo-500/10 px-4 py-2 text-sm text-indigo-300">
            Explore Your Future
          </span>

          <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">
            Discover Top{" "}
            <span className="text-indigo-400">Companies</span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-gray-400 sm:text-lg">
            Explore amazing companies, discover their culture,
            and find opportunities that match your career goals.
          </p>

          <div className="mx-auto mt-9 flex max-w-xl items-center gap-3 rounded-2xl border border-white/10 bg-[#15151c] p-2">
            <Search className="ml-3 shrink-0 text-gray-400" size={21} />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search companies or industries..."
              className="w-full bg-transparent py-3 text-sm text-white outline-none placeholder:text-gray-500"
            />
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-3">
            {[
              ["500+", "Companies"],
              ["12K+", "Open Positions"],
              ["50+", "Industries"],
            ].map(([number, label]) => (
              <div key={label}>
                <h2 className="text-3xl font-bold text-indigo-400">
                  {number}
                </h2>
                <p className="mt-2 text-sm text-gray-500">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Companies Section */}
      <section className="mx-auto max-w-7xl px-5 py-16 sm:py-20">
        <div className="mb-8">
          <p className="text-sm font-semibold uppercase tracking-widest text-indigo-400">
            Find Your Workplace
          </p>
          <h2 className="mt-3 text-3xl font-bold">
            Featured Companies
          </h2>
          <p className="mt-3 text-gray-400">
            Explore organizations and discover your next opportunity.
          </p>
        </div>

        {/* Industry Filters */}
        <div className="mb-9 flex flex-wrap gap-3">
          {industries.map((industry) => (
            <button
              key={industry}
              onClick={() => setSelectedIndustry(industry)}
              className={`rounded-full border px-4 py-2 text-sm transition ${
                selectedIndustry === industry
                  ? "border-indigo-500 bg-indigo-600 text-white"
                  : "border-white/10 bg-[#15151c] text-gray-400 hover:border-indigo-400 hover:text-white"
              }`}
            >
              {industry}
            </button>
          ))}
        </div>

        {/* Company Cards */}
        {filteredCompanies.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredCompanies.map((company) => (
              <div
                key={company.id}
                className="group rounded-2xl border border-white/10 bg-[#111116] p-6 transition duration-300 hover:-translate-y-1 hover:border-indigo-500/50 hover:bg-[#171720]"
              >
                <div className="flex items-start justify-between">
                  <div
                    className={`flex h-14 w-14 items-center justify-center rounded-2xl ${company.color} text-2xl font-bold`}
                  >
                    {company.logo}
                  </div>

                  <span className="rounded-full border border-indigo-400/20 bg-indigo-500/10 px-3 py-1 text-xs text-indigo-300">
                    {company.industry}
                  </span>
                </div>

                <h3 className="mt-6 text-xl font-bold">
                  {company.name}
                </h3>

                <p className="mt-3 min-h-12 text-sm leading-6 text-gray-400">
                  {company.description}
                </p>

                <div className="mt-6 space-y-3 border-t border-white/10 pt-5 text-sm text-gray-400">
                  <div className="flex items-center gap-2">
                    <MapPin size={16} />
                    {company.location}
                  </div>

                  <div className="flex items-center gap-2">
                    <Users size={16} />
                    {company.employees} Employees
                  </div>

                  <div className="flex items-center gap-2 text-indigo-300">
                    <Briefcase size={16} />
                    {company.jobs} Open Positions
                  </div>
                </div>

                <Link
                  href={`/companies/${company.id}`}
                  className="mt-7 flex w-full items-center justify-center gap-2 rounded-xl border border-indigo-500/40 bg-indigo-600/10 py-3 text-sm font-semibold text-indigo-300 transition hover:bg-indigo-600 hover:text-white"
                >
                  View Company
                  <ArrowUpRight size={17} />
                </Link>
              </div>
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-white/10 bg-[#111116] py-16 text-center">
            <Building2 className="mx-auto text-gray-500" size={40} />
            <h3 className="mt-4 text-xl font-semibold">
              No Companies Found
            </h3>
            <p className="mt-2 text-gray-500">
              Try searching with another company name.
            </p>
          </div>
        )}
      </section>

      {/* Bottom CTA */}
      <section className="mx-5 mb-16 rounded-3xl border border-indigo-500/20 bg-gradient-to-r from-indigo-950/70 to-[#111116] px-6 py-14 text-center sm:mx-auto sm:max-w-6xl">
        <h2 className="text-3xl font-bold">
          Ready to Find Your Dream Job?
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-gray-400">
          Explore available opportunities and take the next step
          in your career journey.
        </p>
        <Link
          href="/job"
          className="mt-7 inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-7 py-3 font-semibold transition hover:bg-indigo-500"
        >
          Browse Jobs <ArrowUpRight size={18} />
        </Link>
      </section>
    </main>
  );
}
