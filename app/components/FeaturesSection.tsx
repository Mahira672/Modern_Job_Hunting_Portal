
const features = [
  {
    icon: "⌕",
    title: "Smart Search",
    description: "Find your ideal job with advanced filters.",
  },
  {
    icon: "↗",
    title: "Salary Insights",
    description: "Get real salary data to negotiate confidently.",
  },
  {
    icon: "▥",
    title: "Top Companies",
    description: "Apply to vetted companies that are hiring.",
  },
  {
    icon: "♧",
    title: "Saved Jobs",
    description: "Manage apps and favorites on your dashboard.",
  },
  {
    icon: "✧",
    title: "One-Click Apply",
    description: "Simplify your job applications for an easier process.",
  },
  {
    icon: "▤",
    title: "Resume Builder",
    description: "Create professional resumes with modern templates.",
  },
  {
    icon: "⬡",
    title: "Skill-Based Matching",
    description: "Discover jobs that match your skills and experience.",
  },
  {
    icon: "↗",
    title: "Career Growth Resources",
    description: "Boost your career with quick interview tips.",
  },
];

export default function FeaturesSection() {
  return (
    <section className="bg-[#111111] px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">

        <div className="mb-14 text-center">
          <p className="mb-4 text-xs font-semibold tracking-[0.3em] text-violet-400">
            FEATURES JOB
          </p>

          <h2 className="text-3xl font-bold text-white sm:text-4xl">
            Everything you need
            <br />
            to succeed
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="group flex items-start gap-4"
            >
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-black text-2xl text-purple-300 group-hover:border-violet-500">
                {feature.icon}
              </div>

              <div>
                <h3 className="mb-2 text-base font-semibold text-white">
                  {feature.title}
                </h3>

                <p className="text-sm leading-6 text-gray-400">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
