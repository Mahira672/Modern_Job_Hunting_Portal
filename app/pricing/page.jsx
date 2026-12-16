
"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Crown,
  TrendingUp,
  Zap,
  Plus,
  ArrowRight,
} from "lucide-react";

const plans = [
  {
    name: "Starter",
    icon: Crown,
    monthly: 0,
    yearly: 0,
    description: "Start building your insights hub:",
    features: [
      "Daily AI match brief (top 5)",
      "Verified salary bands",
      "Company insight dashboards",
      "1-click apply, unlimited",
    ],
  },
  {
    name: "Growth",
    icon: TrendingUp,
    monthly: 17,
    yearly: 13,
    popular: true,
    description: "Start building your insights hub:",
    features: [
      "Daily AI match brief (top 5)",
      "Verified salary bands",
      "Company insight dashboards",
      "1-click apply, unlimited",
    ],
  },
  {
    name: "Premium",
    icon: Zap,
    monthly: 99,
    yearly: 74,
    description: "Start building your insights hub:",
    features: [
      "Everything in Pro",
      "Multi-profile career portfolios",
      "Shared talent rooms",
      "Recruiter view (read-only)",
    ],
  },
];

export default function PricingPage() {
  const [billing, setBilling] = useState("monthly");

  return (
    <main className="min-h-screen bg-[#050505] text-white px-5 py-16 sm:py-20">

      {/* Heading */}
      <section className="max-w-5xl mx-auto">

        <div className="text-center mb-10">

          <div className="flex items-center justify-center gap-2 mb-4">
            <span className="h-1.5 w-1.5 bg-indigo-500 rounded-full"></span>
            <p className="text-xs tracking-[3px] text-gray-400 font-medium">
              PRICING
            </p>
            <span className="h-1.5 w-1.5 bg-indigo-500 rounded-full"></span>
          </div>

          <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight leading-tight">
            Pay for the leverage,
            <br />
            not the listings
          </h1>

          <p className="text-gray-500 mt-4 text-sm">
            Choose the perfect plan to accelerate your career.
          </p>

        </div>

        {/* Monthly / Yearly Toggle */}
        <div className="flex justify-center mb-10">

          <div className="flex items-center gap-1 p-1.5 rounded-full bg-[#181818] border border-[#303030]">

            <button
              onClick={() => setBilling("monthly")}
              className={`px-5 py-2 rounded-full text-sm transition-all ${
                billing === "monthly"
                  ? "bg-white text-black"
                  : "text-gray-400 hover:text-white"
              }`}
            >
              Monthly
            </button>

            <button
              onClick={() => setBilling("yearly")}
              className={`px-5 py-2 rounded-full text-sm flex items-center gap-2 transition-all ${
                billing === "yearly"
                  ? "bg-white text-black"
                  : "text-gray-400 hover:text-white"
              }`}
            >
              Yearly
              <span className="bg-fuchsia-600 text-white text-[10px] px-2 py-0.5 rounded-full">
                25%
              </span>
            </button>

          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

          {plans.map((plan) => {
            const Icon = plan.icon;

            const price =
              billing === "monthly"
                ? plan.monthly
                : plan.yearly;

            return (
              <div
                key={plan.name}
                className={`relative flex flex-col rounded-2xl p-6 border transition-all duration-300 hover:-translate-y-1 ${
                  plan.popular
                    ? "bg-[#202020] border-[#414141] shadow-[0_0_35px_rgba(255,255,255,0.06)]"
                    : "bg-[#080808] border-[#242424]"
                }`}
              >

                {/* Plan Header */}
                <div className="flex items-center justify-between mb-6">

                  <div className="flex items-center gap-3">

                    <div className="w-8 h-8 rounded-lg bg-[#17131d] border border-[#29212f] flex items-center justify-center">
                      <Icon
                        size={16}
                        className="text-fuchsia-400"
                      />
                    </div>

                    <h2 className="text-base font-medium text-gray-200">
                      {plan.name}
                    </h2>

                  </div>

                  <div className="flex items-baseline gap-1">

                    <span className="text-3xl font-semibold tracking-tight">
                      ${price}
                    </span>

                    <span className="text-[10px] text-gray-400">
                      /month
                    </span>

                  </div>

                </div>

                {/* Description */}
                <p className="text-sm text-gray-200 mb-4">
                  {plan.description}
                </p>

                {/* Features */}
                <div className="space-y-4 mb-8 flex-grow">

                  {plan.features.map((feature, index) => (

                    <div
                      key={index}
                      className="flex items-center gap-2.5"
                    >

                      <div className="w-4 h-4 shrink-0 rounded bg-[#252525] flex items-center justify-center">
                        <Plus size={12} className="text-gray-300" />
                      </div>

                      <span className="text-xs text-gray-400">
                        {feature}
                      </span>

                    </div>

                  ))}

                </div>

                {/* Button */}
                <Link
                  href={`/signup?plan=${plan.name.toLowerCase()}`}
                  className={`w-full flex items-center justify-between px-4 py-3 rounded-lg text-xs font-medium transition-all ${
                    plan.popular
                      ? "bg-white text-black hover:bg-gray-200"
                      : "bg-[#292929] text-white hover:bg-[#383838]"
                  }`}
                >

                  Choose This Plan

                  <ArrowRight size={15} />

                </Link>

              </div>
            );
          })}

        </div>

      </section>

    </main>
  );
}
