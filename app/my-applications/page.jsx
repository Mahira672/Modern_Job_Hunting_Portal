
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Briefcase,
  Building2,
  CalendarDays,
  MapPin,
  ArrowLeft,
  FileText,
} from "lucide-react";

export default function MyApplicationsPage() {
  const [applications, setApplications] = useState([]);

  useEffect(() => {
    const savedApplications = JSON.parse(
      localStorage.getItem("hireloopApplications") || "[]"
    );

    setApplications(savedApplications);
  }, []);

  const getStatusStyle = (status) => {
    switch (status) {
      case "Accepted":
        return "bg-green-500/15 text-green-400";
      case "Rejected":
        return "bg-red-500/15 text-red-400";
      case "Reviewed":
        return "bg-blue-500/15 text-blue-400";
      default:
        return "bg-yellow-500/15 text-yellow-400";
    }
  };

  return (
    <main className="min-h-screen bg-[#08080b] px-5 py-12 text-white">
      <div className="mx-auto max-w-5xl">

        <Link
          href="/job"
          className="mb-8 inline-flex items-center gap-2 text-gray-400 hover:text-white"
        >
          <ArrowLeft size={18} />
          Back to Jobs
        </Link>

        <div className="mb-10">
          <p className="mb-3 text-sm font-semibold text-indigo-400">
            JOB SEEKER DASHBOARD
          </p>

          <h1 className="text-3xl font-bold sm:text-4xl">
            My Applications
          </h1>

          <p className="mt-3 text-gray-400">
            Track all your submitted job applications in one place.
          </p>
        </div>

        <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-3">

          <div className="rounded-2xl border border-white/10 bg-[#111116] p-6">
            <Briefcase className="mb-3 text-indigo-400" size={25} />
            <p className="text-3xl font-bold">
              {applications.length}
            </p>
            <p className="mt-1 text-sm text-gray-400">
              Total Applications
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#111116] p-6">
            <FileText className="mb-3 text-yellow-400" size={25} />
            <p className="text-3xl font-bold">
              {applications.filter((app) => app.status === "Pending").length}
            </p>
            <p className="mt-1 text-sm text-gray-400">
              Pending
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#111116] p-6">
            <Building2 className="mb-3 text-green-400" size={25} />
            <p className="text-3xl font-bold">
              {applications.filter((app) => app.status === "Accepted").length}
            </p>
            <p className="mt-1 text-sm text-gray-400">
              Accepted
            </p>
          </div>

        </div>

        {applications.length === 0 ? (
          <div className="rounded-2xl border border-white/10 bg-[#111116] px-6 py-16 text-center">

            <Briefcase
              size={48}
              className="mx-auto mb-5 text-gray-500"
            />

            <h2 className="text-2xl font-bold">
              No Applications Yet
            </h2>

            <p className="mt-3 text-gray-400">
              You haven't applied for any jobs yet.
              Start exploring jobs and submit your first application!
            </p>

            <Link
              href="/job"
              className="mt-7 inline-block rounded-xl bg-indigo-600 px-7 py-3 font-semibold hover:bg-indigo-500"
            >
              Browse Jobs
            </Link>

          </div>
        ) : (
          <div className="space-y-5">

            {applications.map((app) => (
              <div
                key={app.id}
                className="rounded-2xl border border-white/10 bg-[#111116] p-6 transition hover:border-indigo-500/40"
              >

                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">

                  <div>
                    <h2 className="text-xl font-bold">
                      {app.jobTitle}
                    </h2>

                    <p className="mt-2 flex items-center gap-2 text-gray-400">
                      <Building2 size={17} />
                      {app.name}
                    </p>
                  </div>

                  <span
                    className={`w-fit rounded-full px-4 py-2 text-sm font-medium ${getStatusStyle(app.status)}`}
                  >
                    {app.status}
                  </span>

                </div>

                <div className="mt-6 grid gap-4 border-t border-white/10 pt-5 sm:grid-cols-2">

                  <p className="flex items-center gap-2 text-sm text-gray-400">
                    <FileText size={17} />
                    {app.email}
                  </p>

                  <p className="flex items-center gap-2 text-sm text-gray-400">
                    <MapPin size={17} />
                    {app.location}
                  </p>

                  <p className="flex items-center gap-2 text-sm text-gray-400">
                    <Briefcase size={17} />
                    Experience: {app.experience}
                  </p>

                  <p className="flex items-center gap-2 text-sm text-gray-400">
                    <CalendarDays size={17} />
                    Applied: {app.submittedAt}
                  </p>

                </div>

              </div>
            ))}

          </div>
        )}

      </div>
    </main>
  );
}
