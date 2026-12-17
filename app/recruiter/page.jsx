
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  LayoutDashboard,
  Briefcase,
  Users,
  FileText,
  Plus,
  Search,
  MapPin,
  TrendingUp,
  X,
} from "lucide-react";

const initialJobs = [
  {
    id: 1,
    title: "Frontend Developer",
    company: "TechNova",
    location: "Remote",
    type: "Full-time",
    salary: "$25 - $40/hour",
    category: "Development",
    description: "Build modern websites using React and Next.js.",
    skills: ["React", "Next.js", "Tailwind CSS"],
    applicants: 12,
    status: "Active",
  },
  {
    id: 2,
    title: "Product Designer",
    company: "DesignHub",
    location: "New York, USA",
    type: "Hybrid",
    salary: "$30 - $45/hour",
    category: "Design",
    description: "Create beautiful digital experiences.",
    skills: ["Figma", "UI/UX"],
    applicants: 8,
    status: "Active",
  },
  {
    id: 3,
    title: "Backend Developer",
    company: "CloudBase",
    location: "Remote",
    type: "Full-time",
    salary: "$35 - $50/hour",
    category: "Development",
    description: "Develop APIs and backend systems.",
    skills: ["Node.js", "MongoDB"],
    applicants: 5,
    status: "Active",
  },
];

function readStorage(key) {
  try {
    const data = JSON.parse(localStorage.getItem(key) || "[]");
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

export default function RecruiterDashboard() {
  const [jobs, setJobs] = useState(initialJobs);
  const [applications, setApplications] = useState([]);
  const [isLoaded, setIsLoaded] = useState(false);

  const [activeTab, setActiveTab] = useState("Overview");
  const [showForm, setShowForm] = useState(false);

  const [jobTitle, setJobTitle] = useState("");
  const [jobLocation, setJobLocation] = useState("");
  const [jobType, setJobType] = useState("Full-time");
  const [search, setSearch] = useState("");

  // Load browser data after the first render
  useEffect(() => {
    const storedJobs = readStorage("hireloopPostedJobs");
    const storedApplications = readStorage("hireloopApplications");

    setJobs([...storedJobs, ...initialJobs]);
    setApplications(storedApplications);
    setIsLoaded(true);
  }, []);

  // Post a new job
  const addJob = (e) => {
    e.preventDefault();

    if (!jobTitle.trim() || !jobLocation.trim()) {
      alert("Please fill in all fields.");
      return;
    }

    const newJob = {
      id: Date.now(),
      title: jobTitle.trim(),
      company: "Your Company",
      location: jobLocation.trim(),
      type: jobType,
      salary: "Not specified",
      category: "Other",
      description: "A new opportunity posted on HireLoop.",
      skills: [],
      applicants: 0,
      status: "Active",
    };

    const oldJobs = readStorage("hireloopPostedJobs");

    localStorage.setItem(
      "hireloopPostedJobs",
      JSON.stringify([newJob, ...oldJobs])
    );

    setJobs((prev) => [newJob, ...prev]);

    setJobTitle("");
    setJobLocation("");
    setJobType("Full-time");
    setShowForm(false);

    alert("Job posted successfully!");
  };

  // Close or reopen a job
  const toggleJobStatus = (id) => {
    const updatedJobs = jobs.map((job) =>
      job.id === id
        ? {
            ...job,
            status: job.status === "Active" ? "Closed" : "Active",
          }
        : job
    );

    setJobs(updatedJobs);

    const postedJobs = updatedJobs.filter(
      (job) => !initialJobs.some((original) => original.id === job.id)
    );

    localStorage.setItem(
      "hireloopPostedJobs",
      JSON.stringify(postedJobs)
    );
  };

  // Search jobs
  const filteredJobs = jobs.filter((job) =>
    job.title.toLowerCase().includes(search.toLowerCase())
  );

  // Dashboard statistics
  const stats = [
    {
      label: "Total Jobs",
      value: jobs.length,
      icon: Briefcase,
    },
    {
      label: "Active Jobs",
      value: jobs.filter((job) => job.status === "Active").length,
      icon: TrendingUp,
    },
    {
      label: "Total Applicants",
      value: applications.length,
      icon: Users,
    },
    {
      label: "Pending Applications",
      value: applications.filter((app) => app.status === "Pending").length,
      icon: FileText,
    },
  ];

  const navItems = [
    { name: "Overview", icon: LayoutDashboard },
    { name: "Jobs", icon: Briefcase },
    { name: "Applicants", icon: Users },
  ];

  // Keep server and browser initial HTML identical
  if (!isLoaded) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#08080b] text-white">
        <p className="text-lg text-gray-400">Loading Dashboard...</p>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-[#08080b] text-white">
      <div className="flex min-h-screen flex-col lg:flex-row">

        {/* Sidebar */}
        <aside className="w-full border-b border-white/10 bg-[#0d0d13] p-6 lg:min-h-screen lg:w-64 lg:border-b-0 lg:border-r">
          <Link href="/" className="text-2xl font-bold">
            <span className="text-blue-400">hire</span>
            <span className="text-orange-400">loop</span>
          </Link>

          <p className="mt-10 text-xs uppercase tracking-widest text-gray-500">
            Recruiter Menu
          </p>

          <nav className="mt-4 space-y-2">
            {navItems.map((item) => {
              const Icon = item.icon;

              return (
                <button
                  key={item.name}
                  onClick={() => setActiveTab(item.name)}
                  className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left ${
                    activeTab === item.name
                      ? "bg-indigo-600 text-white"
                      : "text-gray-400 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  <Icon size={19} />
                  {item.name}
                </button>
              );
            })}
          </nav>

          <Link
            href="/"
            className="mt-10 block text-sm text-gray-400 hover:text-white"
          >
            ← Back to Website
          </Link>
        </aside>

        {/* Main Dashboard */}
        <section className="min-w-0 flex-1 p-5 sm:p-8 lg:p-10">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-sm text-gray-400">Welcome back!</p>

              <h1 className="mt-1 text-3xl font-bold">
                Recruiter Dashboard
              </h1>

              <p className="mt-2 text-gray-400">
                Manage your jobs and applicants in one place.
              </p>
            </div>

            <button
              onClick={() => setShowForm(true)}
              className="flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 font-semibold hover:bg-indigo-500"
            >
              <Plus size={18} />
              Post a Job
            </button>
          </div>

          {/* Overview */}
          {activeTab === "Overview" && (
            <>
              <div className="mt-10 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
                {stats.map((stat) => {
                  const Icon = stat.icon;

                  return (
                    <div
                      key={stat.label}
                      className="rounded-2xl border border-white/10 bg-[#111119] p-6"
                    >
                      <div className="flex items-center justify-between">
                        <p className="text-sm text-gray-400">
                          {stat.label}
                        </p>

                        <Icon className="text-indigo-400" size={22} />
                      </div>

                      <h2 className="mt-4 text-3xl font-bold">
                        {stat.value}
                      </h2>
                    </div>
                  );
                })}
              </div>

              <div className="mt-10 rounded-2xl border border-white/10 bg-[#111119] p-6">
                <h2 className="text-xl font-bold">Recent Jobs</h2>

                <div className="mt-5 space-y-3">
                  {jobs.slice(0, 4).map((job) => (
                    <div
                      key={job.id}
                      className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-white/[0.03] p-4"
                    >
                      <div>
                        <h3 className="font-semibold">{job.title}</h3>

                        <p className="mt-1 text-sm text-gray-400">
                          {job.location} · {job.type}
                        </p>
                      </div>

                      <span
                        className={`text-sm ${
                          job.status === "Active"
                            ? "text-green-400"
                            : "text-red-400"
                        }`}
                      >
                        {job.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}

          {/* Jobs Tab */}
          {activeTab === "Jobs" && (
            <div className="mt-10 rounded-2xl border border-white/10 bg-[#111119] p-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <h2 className="text-xl font-bold">Manage Jobs</h2>

                <div className="flex items-center gap-2 rounded-xl border border-white/10 px-3">
                  <Search size={17} className="text-gray-400" />

                  <input
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search jobs..."
                    className="w-40 bg-transparent py-3 text-sm outline-none"
                  />
                </div>
              </div>

              <div className="mt-6 space-y-4">
                {filteredJobs.map((job) => (
                  <div
                    key={job.id}
                    className="flex flex-wrap items-center justify-between gap-4 rounded-xl bg-white/[0.03] p-4"
                  >
                    <div>
                      <h3 className="font-semibold">{job.title}</h3>

                      <p className="mt-1 text-sm text-gray-400">
                        <MapPin size={14} className="mr-1 inline" />
                        {job.location} · {job.type}
                      </p>

                      <p className="mt-1 text-xs text-gray-500">
                        {job.applicants} applicants
                      </p>
                    </div>

                    <div className="flex items-center gap-3">
                      <span className="text-sm text-gray-300">
                        {job.status}
                      </span>

                      <button
                        onClick={() => toggleJobStatus(job.id)}
                        className="rounded-lg border border-white/10 px-3 py-2 text-xs hover:bg-white/10"
                      >
                        {job.status === "Active"
                          ? "Close Job"
                          : "Reopen Job"}
                      </button>
                    </div>
                  </div>
                ))}

                {filteredJobs.length === 0 && (
                  <p className="py-8 text-center text-gray-400">
                    No jobs found.
                  </p>
                )}
              </div>
            </div>
          )}

          {/* Applicants Tab */}
          {activeTab === "Applicants" && (
            <div className="mt-10 rounded-2xl border border-white/10 bg-[#111119] p-6">
              <h2 className="text-xl font-bold">Applicants</h2>

              {applications.length === 0 ? (
                <p className="mt-8 text-center text-gray-400">
                  No applicants yet.
                </p>
              ) : (
                <div className="mt-6 space-y-4">
                  {applications.map((app, index) => (
                    <div
                      key={app.id || index}
                      className="rounded-xl bg-white/[0.03] p-4"
                    >
                      <h3 className="font-semibold">
                        {app.name || "Applicant"}
                      </h3>

                      <p className="mt-1 text-sm text-gray-400">
                        {app.jobTitle}
                      </p>

                      <p className="mt-1 text-sm text-gray-500">
                        {app.email}
                      </p>

                      <span className="mt-3 inline-block text-sm text-yellow-400">
                        {app.status || "Pending"}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </section>
      </div>

      {/* Post Job Modal */}
      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4">
          <form
            onSubmit={addJob}
            className="w-full max-w-lg rounded-2xl border border-white/10 bg-[#15151f] p-7"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold">Post a New Job</h2>

              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="text-gray-400 hover:text-white"
              >
                <X />
              </button>
            </div>

            <label className="mt-6 block text-sm text-gray-300">
              Job Title
            </label>

            <input
              value={jobTitle}
              onChange={(e) => setJobTitle(e.target.value)}
              placeholder="e.g. Frontend Developer"
              className="mt-2 w-full rounded-xl border border-white/10 bg-black/30 p-3 outline-none focus:border-indigo-500"
            />

            <label className="mt-5 block text-sm text-gray-300">
              Location
            </label>

            <input
              value={jobLocation}
              onChange={(e) => setJobLocation(e.target.value)}
              placeholder="e.g. Remote"
              className="mt-2 w-full rounded-xl border border-white/10 bg-black/30 p-3 outline-none focus:border-indigo-500"
            />

            <label className="mt-5 block text-sm text-gray-300">
              Job Type
            </label>

            <select
              value={jobType}
              onChange={(e) => setJobType(e.target.value)}
              className="mt-2 w-full rounded-xl border border-white/10 bg-black/30 p-3 outline-none"
            >
              <option>Full-time</option>
              <option>Part-time</option>
              <option>Contract</option>
              <option>Internship</option>
              <option>Remote</option>
            </select>

            <button
              type="submit"
              className="mt-7 w-full rounded-xl bg-indigo-600 py-3 font-semibold hover:bg-indigo-500"
            >
              Publish Job
            </button>
          </form>
        </div>
      )}
    </main>
  );
}
