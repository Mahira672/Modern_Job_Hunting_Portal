
"use client";

import { useEffect, useState, Suspense } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  ArrowLeft,
  MapPin,
  Briefcase,
  Banknote,
  Building2,
} from "lucide-react";

const defaultJobs = [
  {
    id: "1",
    title: "Frontend Developer",
    company: "TechNova",
    location: "Remote",
    type: "Full-time",
    salary: "$25 - $40/hour",
    category: "Development",
    description:
      "Build modern websites using React and Next.js. Work with a talented team to create responsive and user-friendly web applications.",
    skills: ["React", "Next.js", "Tailwind CSS"],
  },
  {
    id: "2",
    title: "Product Designer",
    company: "DesignHub",
    location: "New York, USA",
    type: "Hybrid",
    salary: "$30 - $45/hour",
    category: "Design",
    description:
      "Create beautiful and user-friendly digital experiences. Collaborate with developers and product teams to improve product design.",
    skills: ["Figma", "UI/UX", "Prototyping"],
  },
  {
    id: "3",
    title: "Backend Developer",
    company: "CloudBase",
    location: "Remote",
    type: "Full-time",
    salary: "$35 - $50/hour",
    category: "Development",
    description:
      "Develop and maintain backend services, APIs and database systems for modern applications.",
    skills: ["Node.js", "MongoDB", "API"],
  },
  {
    id: "4",
    title: "Digital Marketing Specialist",
    company: "Growthify",
    location: "London, UK",
    type: "Part-time",
    salary: "$20 - $30/hour",
    category: "Marketing",
    description:
      "Plan and manage digital marketing campaigns to increase brand awareness and business growth.",
    skills: ["SEO", "Marketing", "Analytics"],
  },
  {
    id: "5",
    title: "DevOps Engineer",
    company: "DevStack",
    location: "Remote",
    type: "Full-time",
    salary: "$40 - $60/hour",
    category: "Development",
    description:
      "Manage cloud infrastructure, automate deployments and improve application performance.",
    skills: ["AWS", "Docker", "Kubernetes"],
  },
  {
    id: "6",
    title: "Data Analyst",
    company: "DataWorks",
    location: "New York, USA",
    type: "Contract",
    salary: "$28 - $42/hour",
    category: "Data",
    description:
      "Analyze business data, create reports and provide useful insights to support business decisions.",
    skills: ["SQL", "Python", "Power BI"],
  },
];

function JobDetailsContent() {
  const params = useParams();
  const jobId = String(params.id);

  const [jobs, setJobs] = useState(defaultJobs);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load recruiter-posted jobs from localStorage
  useEffect(() => {
    try {
      const storedJobs = JSON.parse(
        localStorage.getItem("hireloopPostedJobs") || "[]"
      );

      const validStoredJobs = Array.isArray(storedJobs)
        ? storedJobs
        : [];

      setJobs([...validStoredJobs, ...defaultJobs]);
    } catch (error) {
      console.error("Could not load jobs:", error);
      setJobs(defaultJobs);
    }

    setIsLoaded(true);
  }, []);

  if (!isLoaded) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#08080b] text-white">
        Loading Job Details...
      </div>
    );
  }

  const job = jobs.find(
    (item) => String(item.id) === jobId
  );

  if (!job) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#08080b] px-5 text-white">
        <h1 className="text-3xl font-bold">Job Not Found</h1>

        <p className="mt-3 text-gray-400">
          Sorry, this job does not exist.
        </p>

        <Link
          href="/job"
          className="mt-6 rounded-xl bg-indigo-600 px-6 py-3 hover:bg-indigo-500"
        >
          Back to Jobs
        </Link>
      </div>
    );
  }

  const skills = Array.isArray(job.skills) ? job.skills : [];

  return (
    <main className="min-h-screen bg-[#08080b] px-5 py-12 text-white">
      <div className="mx-auto max-w-4xl">

        <Link
          href="/job"
          className="mb-8 inline-flex items-center gap-2 text-gray-400 hover:text-white"
        >
          <ArrowLeft size={18} />
          Back to Browse Jobs
        </Link>

        <div className="rounded-3xl border border-white/10 bg-[#111116] p-6 sm:p-10">

          <span className="inline-block rounded-full bg-indigo-500/15 px-4 py-2 text-sm text-indigo-400">
            {job.category || "Other"}
          </span>

          <h1 className="mt-5 text-3xl font-bold sm:text-4xl">
            {job.title}
          </h1>

          <div className="mt-4 flex items-center gap-2 text-gray-400">
            <Building2 size={18} />
            {job.company || "Your Company"}
          </div>

          {/* Job Information */}
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">

            <div className="rounded-xl bg-white/5 p-4">
              <MapPin className="mb-3 text-indigo-400" />
              <p className="text-sm text-gray-400">Location</p>
              <p className="mt-1 font-medium">
                {job.location || "Not specified"}
              </p>
            </div>

            <div className="rounded-xl bg-white/5 p-4">
              <Briefcase className="mb-3 text-indigo-400" />
              <p className="text-sm text-gray-400">Job Type</p>
              <p className="mt-1 font-medium">
                {job.type || "Not specified"}
              </p>
            </div>

            <div className="rounded-xl bg-white/5 p-4">
              <Banknote className="mb-3 text-indigo-400" />
              <p className="text-sm text-gray-400">Salary</p>
              <p className="mt-1 font-medium">
                {job.salary || "Not specified"}
              </p>
            </div>

          </div>

          {/* Description */}
          <div className="mt-10">
            <h2 className="text-2xl font-bold">
              Job Description
            </h2>

            <p className="mt-4 leading-8 text-gray-400">
              {job.description || "No description available."}
            </p>
          </div>

          {/* Skills */}
          <div className="mt-10">
            <h2 className="text-2xl font-bold">
              Required Skills
            </h2>

            <div className="mt-4 flex flex-wrap gap-3">
              {skills.length > 0 ? (
                skills.map((skill, index) => (
                  <span
                    key={index}
                    className="rounded-lg border border-white/10 bg-white/5 px-4 py-2 text-sm text-gray-300"
                  >
                    {skill}
                  </span>
                ))
              ) : (
                <p className="text-gray-400">
                  Skills not specified.
                </p>
              )}
            </div>
          </div>

          {/* Apply Button */}
          <Link
            href={`/apply?jobId=${encodeURIComponent(String(job.id))}&title=${encodeURIComponent(job.title)}`}
            className="mt-10 block w-full rounded-xl bg-indigo-600 py-4 text-center font-semibold transition hover:bg-indigo-500"
          >
            Apply Now
          </Link>

        </div>
      </div>
    </main>
  );
}

export default function JobDetailsPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-[#08080b] text-white">
          Loading Job Details...
        </div>
      }
    >
      <JobDetailsContent />
    </Suspense>
  );
}
