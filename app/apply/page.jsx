
"use client";

import { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { Send, Upload, ArrowLeft } from "lucide-react";

function ApplyForm() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const jobTitle = searchParams.get("title") || "Job Application";
  const jobId = searchParams.get("jobId") || "";

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    location: "",
    experience: "",
    coverLetter: "",
  });

  const [resumeName, setResumeName] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const application = {
      id: Date.now(),
      jobId,
      jobTitle,
      ...formData,
      resumeName,
      submittedAt: new Date().toLocaleDateString(),
      status: "Pending",
    };

    const oldApplications = JSON.parse(
      localStorage.getItem("hireloopApplications") || "[]"
    );

    localStorage.setItem(
      "hireloopApplications",
      JSON.stringify([...oldApplications, application])
    );

    alert("Your application has been submitted successfully!");

    router.push("/my-applications");
  };

  return (
    <main className="min-h-screen bg-[#08080b] px-5 py-12 text-white">
      <div className="mx-auto max-w-3xl">

        <Link
          href="/job"
          className="mb-8 inline-flex items-center gap-2 text-gray-400 hover:text-white"
        >
          <ArrowLeft size={18} />
          Back to Jobs
        </Link>

        <div className="mb-8">
          <p className="mb-3 text-sm font-semibold text-indigo-400">
            HIRELOOP APPLICATION
          </p>

          <h1 className="text-3xl font-bold sm:text-4xl">
            Apply for {jobTitle}
          </h1>

          <p className="mt-3 text-gray-400">
            Complete the form below to submit your job application.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="space-y-6 rounded-2xl border border-white/10 bg-[#111116] p-6 sm:p-8"
        >

          <div>
            <label className="mb-2 block text-sm text-gray-300">
              Full Name *
            </label>

            <input
              type="text"
              name="name"
              required
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter your full name"
              className="w-full rounded-lg border border-white/10 bg-[#08080b] px-4 py-3 outline-none focus:border-indigo-500"
            />
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm text-gray-300">
                Email Address *
              </label>

              <input
                type="email"
                name="email"
                required
                value={formData.email}
                onChange={handleChange}
                placeholder="your@email.com"
                className="w-full rounded-lg border border-white/10 bg-[#08080b] px-4 py-3 outline-none focus:border-indigo-500"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm text-gray-300">
                Phone Number *
              </label>

              <input
                type="tel"
                name="phone"
                required
                value={formData.phone}
                onChange={handleChange}
                placeholder="Your phone number"
                className="w-full rounded-lg border border-white/10 bg-[#08080b] px-4 py-3 outline-none focus:border-indigo-500"
              />
            </div>
          </div>

          <div>
            <label className="mb-2 block text-sm text-gray-300">
              Current Location *
            </label>

            <input
              type="text"
              name="location"
              required
              value={formData.location}
              onChange={handleChange}
              placeholder="City, Country"
              className="w-full rounded-lg border border-white/10 bg-[#08080b] px-4 py-3 outline-none focus:border-indigo-500"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm text-gray-300">
              Years of Experience *
            </label>

            <select
              name="experience"
              required
              value={formData.experience}
              onChange={handleChange}
              className="w-full rounded-lg border border-white/10 bg-[#08080b] px-4 py-3 text-gray-300 outline-none focus:border-indigo-500"
            >
              <option value="">Select experience</option>
              <option value="Fresher">Fresher</option>
              <option value="Less than 1 year">Less than 1 year</option>
              <option value="1-3 years">1-3 years</option>
              <option value="3-5 years">3-5 years</option>
              <option value="5+ years">5+ years</option>
            </select>
          </div>

          <div>
            <label className="mb-2 block text-sm text-gray-300">
              Upload Resume (PDF)
            </label>

            <label className="flex cursor-pointer items-center gap-3 rounded-lg border border-dashed border-white/20 bg-[#08080b] p-5 hover:border-indigo-500">
              <Upload className="text-indigo-400" />

              <span className="text-sm text-gray-400">
                {resumeName || "Choose your resume PDF"}
              </span>

              <input
                type="file"
                accept=".pdf,application/pdf"
                className="hidden"
                onChange={(e) => {
                  const file = e.target.files?.[0];

                  if (file && file.type !== "application/pdf") {
                    alert("Please upload a PDF file.");
                    e.target.value = "";
                    return;
                  }

                  if (file && file.size > 5 * 1024 * 1024) {
                    alert("Resume must be smaller than 5 MB.");
                    e.target.value = "";
                    return;
                  }

                  setResumeName(file ? file.name : "");
                }}
              />
            </label>

            <p className="mt-2 text-xs text-gray-500">
              PDF format, maximum 5 MB.
            </p>
          </div>

          <div>
            <label className="mb-2 block text-sm text-gray-300">
              Cover Letter *
            </label>

            <textarea
              name="coverLetter"
              required
              rows={5}
              value={formData.coverLetter}
              onChange={handleChange}
              placeholder="Tell the recruiter why you are suitable for this position..."
              className="w-full resize-none rounded-lg border border-white/10 bg-[#08080b] px-4 py-3 outline-none focus:border-indigo-500"
            />
          </div>

          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-indigo-600 py-4 font-semibold transition hover:bg-indigo-500"
          >
            <Send size={18} />
            Submit Application
          </button>

        </form>
      </div>
    </main>
  );
}

export default function ApplyPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#08080b] flex items-center justify-center text-white">
          Loading Application Form...
        </div>
      }
    >
      <ApplyForm />
    </Suspense>
  );
}
