import Link from "next/link";
import type { ReactNode } from "react";
import {
  MapPin,
  Laptop,
  Banknote,
  ArrowRight,
  type LucideIcon,
} from "lucide-react";

const jobs = [
  {
    id: 1,
    title: "Frontend Developer",
    description:
      "Showcase your commitment to diversity and inclusion by highlighting initiatives",
    location: "New York, USA",
    type: "Hybrid",
    salary: "€25-€40/hour",
  },
  {
    id: 2,
    title: "Product Designer",
    description:
      "Showcase your commitment to diversity and inclusion by highlighting initiatives",
    location: "New York, USA",
    type: "Hybrid",
    salary: "€25-€40/hour",
  },
  {
    id: 3,
    title: "Backend Developer",
    description:
      "Showcase your commitment to diversity and inclusion by highlighting initiatives",
    location: "New York, USA",
    type: "Hybrid",
    salary: "€25-€40/hour",
  },
  {
    id: 4,
    title: "DevOps Engineer",
    description:
      "Showcase your commitment to diversity and inclusion by highlighting initiatives",
    location: "New York, USA",
    type: "Hybrid",
    salary: "€25-€40/hour",
  },
  {
    id: 5,
    title: "AI Engineer",
    description:
      "Showcase your commitment to diversity and inclusion by highlighting initiatives",
    location: "New York, USA",
    type: "Hybrid",
    salary: "€25-€40/hour",
  },
  {
    id: 6,
    title: "QA Engineer",
    description:
      "Showcase your commitment to diversity and inclusion by highlighting initiatives",
    location: "New York, USA",
    type: "Hybrid",
    salary: "€25-€40/hour",
  },
];

function Tag({
  icon: Icon,
  children,
}: {
  icon: LucideIcon;
  children: ReactNode;
}) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-white/[0.06] px-3 py-1.5 text-xs text-gray-300">
      <Icon className="h-3.5 w-3.5 text-pink-400" aria-hidden="true" />
      {children}
    </span>
  );
}

export default function JobDiscovery() {
  return (
    <section className="px-5 py-20">
      <div className="mx-auto max-w-6xl">
        {/* Heading */}
        <div className="mx-auto max-w-md text-center">
          <p className="inline-flex items-center gap-3 font-mono text-xs tracking-widest text-gray-300">
            <span className="h-1.5 w-1.5 rounded-full bg-indigo-500" />
            SMART JOB DISCOVERY
            <span className="h-1.5 w-1.5 rounded-full bg-indigo-500" />
          </p>
          <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
            The roles you’d never find by searching
          </h2>
        </div>

        {/* Cards */}
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {jobs.map((job) => (
            <article
              key={job.id}
              className="flex flex-col rounded-2xl border border-white/5 bg-[#141414] p-6"
            >
              <h3 className="text-xl font-semibold">{job.title}</h3>
              <p className="mt-3 text-sm leading-6 text-gray-500">
                {job.description}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                <Tag icon={MapPin}>{job.location}</Tag>
                <Tag icon={Laptop}>{job.type}</Tag>
                <Tag icon={Banknote}>{job.salary}</Tag>
              </div>

              <Link
                href={`/jobs/${job.id}`}
                className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-white transition hover:text-indigo-400"
              >
                Apply Now
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </article>
          ))}
        </div>

        {/* View all button */}
        <div className="mt-10 text-center">
          <Link
            href="/jobs"
            className="inline-block rounded-full bg-white px-6 py-3 text-sm font-medium text-black transition hover:bg-gray-200"
          >
            View all jobs
          </Link>
        </div>
      </div>
    </section>
  );
}