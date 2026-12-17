
"use client";

import { Suspense } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  MapPin,
  Users,
  Briefcase,
  Globe,
  ArrowLeft,
  ArrowUpRight,
  Building2,
  CheckCircle,
} from "lucide-react";

const companies = [
  {
    id: "1",
    name: "Google",
    logo: "G",
    color: "bg-blue-600",
    industry: "Technology",
    location: "California, USA",
    employees: "100K+",
    jobs: 24,
    website: "https://www.google.com",
    description:
      "Google is a global technology company focused on organizing information and making it universally accessible and useful.",
    mission:
      "To organize the world's information and make it universally accessible and useful.",
    benefits: [
      "Health Insurance",
      "Flexible Work",
      "Career Growth",
      "Learning Programs",
    ],
  },
  {
    id: "2",
    name: "Microsoft",
    logo: "M",
    color: "bg-sky-600",
    industry: "Software",
    location: "Washington, USA",
    employees: "200K+",
    jobs: 18,
    website: "https://www.microsoft.com",
    description:
      "Microsoft develops software, services and technology that help people and businesses achieve more.",
    mission:
      "To empower every person and every organization on the planet to achieve more.",
    benefits: [
      "Health Insurance",
      "Remote Work",
      "Paid Leave",
      "Learning Programs",
    ],
  },
  {
    id: "3",
    name: "Spotify",
    logo: "S",
    color: "bg-green-600",
    industry: "Music & Technology",
    location: "Stockholm, Sweden",
    employees: "9K+",
    jobs: 12,
    website: "https://www.spotify.com",
    description:
      "Spotify is a digital music streaming platform connecting creators and listeners around the world.",
    mission: "To unlock the potential of human creativity.",
    benefits: [
      "Flexible Work",
      "Health Insurance",
      "Creative Culture",
      "Career Growth",
    ],
  },
  {
    id: "4",
    name: "Airbnb",
    logo: "A",
    color: "bg-rose-600",
    industry: "Travel & Technology",
    location: "San Francisco, USA",
    employees: "6K+",
    jobs: 15,
    website: "https://www.airbnb.com",
    description:
      "Airbnb is a global platform that connects people with unique places to stay and experiences.",
    mission: "To create a world where anyone can belong anywhere.",
    benefits: [
      "Travel Benefits",
      "Flexible Work",
      "Health Insurance",
      "Career Growth",
    ],
  },
  {
    id: "5",
    name: "Netflix",
    logo: "N",
    color: "bg-red-600",
    industry: "Entertainment",
    location: "California, USA",
    employees: "13K+",
    jobs: 9,
    website: "https://www.netflix.com",
    description:
      "Netflix is an entertainment company offering movies, series and original content worldwide.",
    mission: "To entertain the world.",
    benefits: [
      "Flexible Work",
      "Health Insurance",
      "Creative Environment",
      "Paid Leave",
    ],
  },
  {
    id: "6",
    name: "Amazon",
    logo: "a",
    color: "bg-orange-600",
    industry: "E-commerce",
    location: "Seattle, USA",
    employees: "1M+",
    jobs: 30,
    website: "https://www.amazon.com",
    description:
      "Amazon is a global company focused on e-commerce, cloud computing and digital services.",
    mission: "To be Earth's most customer-centric company.",
    benefits: [
      "Health Insurance",
      "Career Growth",
      "Paid Leave",
      "Learning Programs",
    ],
  },
];

function CompanyDetailsContent() {
  const params = useParams();

  const company = companies.find(
    (item) => item.id === String(params.id)
  );

  if (!company) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center bg-[#08080b] px-5 text-white">
        <Building2 size={55} className="text-gray-500" />

        <h1 className="mt-5 text-3xl font-bold">
          Company Not Found
        </h1>

        <Link
          href="/companies"
          className="mt-6 text-indigo-400 hover:text-indigo-300"
        >
          Back to Companies
        </Link>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#08080b] text-white">

      {/* Company Banner */}
      <section className="border-b border-white/10 bg-gradient-to-br from-indigo-950/60 via-[#10101a] to-[#08080b] px-5 py-16 sm:py-24">
        <div className="mx-auto max-w-6xl">

          <Link
            href="/companies"
            className="mb-10 inline-flex items-center gap-2 text-sm text-gray-400 transition hover:text-white"
          >
            <ArrowLeft size={17} />
            Back to Companies
          </Link>

          <div className="flex flex-col gap-7 sm:flex-row sm:items-center">

            <div
              className={`flex h-24 w-24 shrink-0 items-center justify-center rounded-3xl ${company.color} text-5xl font-bold shadow-xl`}
            >
              {company.logo}
            </div>

            <div>
              <span className="rounded-full border border-indigo-400/30 bg-indigo-500/10 px-3 py-1 text-xs text-indigo-300">
                {company.industry}
              </span>

              <h1 className="mt-4 text-4xl font-bold sm:text-5xl">
                {company.name}
              </h1>

              <div className="mt-4 flex flex-wrap gap-5 text-sm text-gray-400">

                <span className="flex items-center gap-2">
                  <MapPin size={17} />
                  {company.location}
                </span>

                <span className="flex items-center gap-2">
                  <Users size={17} />
                  {company.employees} Employees
                </span>

                <span className="flex items-center gap-2">
                  <Briefcase size={17} />
                  {company.jobs} Open Jobs
                </span>

              </div>
            </div>
          </div>

          <a
            href={company.website}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center gap-2 rounded-xl border border-white/15 px-5 py-3 text-sm font-semibold transition hover:bg-white/10"
          >
            <Globe size={17} />
            Visit Website
            <ArrowUpRight size={16} />
          </a>

        </div>
      </section>

      {/* Company Information */}
      <section className="mx-auto grid max-w-6xl gap-8 px-5 py-14 lg:grid-cols-3">

        <div className="space-y-8 lg:col-span-2">

          {/* About */}
          <div className="rounded-2xl border border-white/10 bg-[#111116] p-7">
            <h2 className="text-2xl font-bold">
              About {company.name}
            </h2>

            <p className="mt-5 leading-8 text-gray-400">
              {company.description}
            </p>
          </div>

          {/* Mission */}
          <div className="rounded-2xl border border-white/10 bg-[#111116] p-7">
            <h2 className="text-2xl font-bold">
              Our Mission
            </h2>

            <p className="mt-5 leading-8 text-gray-400">
              {company.mission}
            </p>
          </div>

          {/* Benefits */}
          <div className="rounded-2xl border border-white/10 bg-[#111116] p-7">
            <h2 className="text-2xl font-bold">
              Benefits & Perks
            </h2>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">

              {company.benefits.map((benefit) => (
                <div
                  key={benefit}
                  className="flex items-center gap-3 text-gray-300"
                >
                  <CheckCircle
                    size={19}
                    className="text-indigo-400"
                  />
                  {benefit}
                </div>
              ))}

            </div>
          </div>

        </div>

        {/* Sidebar */}
        <aside className="h-fit rounded-2xl border border-indigo-500/20 bg-[#151521] p-7">

          <h2 className="text-xl font-bold">
            Company Overview
          </h2>

          <div className="mt-7 space-y-6">

            <div>
              <p className="text-sm text-gray-500">
                Company Name
              </p>
              <p className="mt-2 font-semibold">
                {company.name}
              </p>
            </div>

            <div>
              <p className="text-sm text-gray-500">
                Industry
              </p>
              <p className="mt-2 font-semibold">
                {company.industry}
              </p>
            </div>

            <div>
              <p className="text-sm text-gray-500">
                Headquarters
              </p>
              <p className="mt-2 font-semibold">
                {company.location}
              </p>
            </div>

            <div>
              <p className="text-sm text-gray-500">
                Team Size
              </p>
              <p className="mt-2 font-semibold">
                {company.employees}
              </p>
            </div>

          </div>

          <div className="mt-8 border-t border-white/10 pt-7">

            <p className="text-3xl font-bold text-indigo-400">
              {company.jobs}
            </p>

            <p className="mt-1 text-sm text-gray-400">
              Available Job Opportunities
            </p>

            <Link
              href="/job"
              className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 py-3 font-semibold transition hover:bg-indigo-500"
            >
              Browse Jobs
              <ArrowUpRight size={17} />
            </Link>

          </div>
        </aside>

      </section>
    </main>
  );
}

export default function CompanyDetailsPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-[#08080b] text-white">
          Loading company details...
        </div>
      }
    >
      <CompanyDetailsContent />
    </Suspense>
  );
}
