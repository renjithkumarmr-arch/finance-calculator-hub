"use client";

import { useState } from "react";
import Link from "next/link";

type AssistantResult = {
  title: string;
  answer: string;
  link: string;
  linkText: string;
};

function detectIntent(question: string): AssistantResult {
  const text = question.toLowerCase();

  if (
    text.includes("home") ||
    text.includes("house") ||
    text.includes("flat") ||
    text.includes("loan")
  ) {
    return {
      title: "Home affordability detected",
      answer:
        "This looks like a home loan or house affordability question. Start with comparing home loan options, EMI, interest and repayment burden.",
      link: "/tools/compare-home-loans",
      linkText: "Compare Home Loans",
    };
  }

  if (
    text.includes("sip") ||
    text.includes("invest") ||
    text.includes("crore") ||
    text.includes("wealth")
  ) {
    return {
      title: "Investment planning detected",
      answer:
        "This looks like an investment or wealth-building question. Compare SIP amounts or use the wealth projection tool to estimate your long-term corpus.",
      link: "/tools/compare-sips",
      linkText: "Compare SIPs",
    };
  }

  if (
    text.includes("retire") ||
    text.includes("retirement")
  ) {
    return {
      title: "Retirement planning detected",
      answer:
        "This looks like a retirement planning question. Estimate your future expenses, required corpus and monthly investment requirement.",
      link: "/tools/retirement-planner",
      linkText: "Open Retirement Planner",
    };
  }

  if (
    text.includes("fire") ||
    text.includes("financial independence")
  ) {
    return {
      title: "FIRE planning detected",
      answer:
        "This looks like a FIRE question. Estimate the corpus required to become financially independent and the possible age when you can reach it.",
      link: "/tools/fire-calculator",
      linkText: "Open FIRE Calculator",
    };
  }

  if (
    text.includes("salary") ||
    text.includes("offer") ||
    text.includes("ctc") ||
    text.includes("job")
  ) {
    return {
      title: "Salary comparison detected",
      answer:
        "This looks like a salary offer decision. Compare offers by take-home income instead of only CTC.",
      link: "/tools/compare-salary-offers",
      linkText: "Compare Salary Offers",
    };
  }

  if (
    text.includes("child") ||
    text.includes("education") ||
    text.includes("college") ||
    text.includes("school")
  ) {
    return {
      title: "Child education planning detected",
      answer:
        "This looks like an education planning question. Estimate future education cost and required monthly investment.",
      link: "/tools/child-education-planner",
      linkText: "Open Child Education Planner",
    };
  }

  if (
    text.includes("car") ||
    text.includes("vehicle")
  ) {
    return {
      title: "Car affordability detected",
      answer:
        "This looks like a car affordability question. Check safe EMI, affordable loan amount and recommended car budget.",
      link: "/tools/car-affordability",
      linkText: "Check Car Affordability",
    };
  }

  if (
    text.includes("rent") ||
    text.includes("buy")
  ) {
    return {
      title: "Rent vs buy detected",
      answer:
        "This looks like a rent vs buy decision. Compare rent paid, EMI burden and estimated property value.",
      link: "/tools/rent-vs-buy",
      linkText: "Open Rent vs Buy",
    };
  }

  return {
    title: "Financial decision detected",
    answer:
      "I can help you choose the right tool. For now, start with SIP comparison, home loan comparison, retirement planning or wealth projection.",
    link: "/",
    linkText: "View All Tools",
  };
}

export function FinancialAssistant() {
  const [question, setQuestion] = useState(
    "If I invest ₹15,000 every month, when will I reach ₹1 crore?"
  );

  const [result, setResult] = useState<AssistantResult | null>(null);

  function askAssistant() {
    setResult(detectIntent(question));
  }

  return (
    <div className="rounded-3xl border bg-white p-6 shadow-sm">
      <h2 className="text-2xl font-black text-slate-950">
        Ask Finance AI
      </h2>

      <p className="mt-2 text-slate-600">
        Type your money question. The assistant will guide you to the right decision tool.
      </p>

      <textarea
        value={question}
        onChange={(event) => setQuestion(event.target.value)}
        className="mt-5 min-h-32 w-full rounded-2xl border p-4 text-slate-950 outline-none focus:border-slate-900"
      />

      <button
        type="button"
        onClick={askAssistant}
        className="mt-4 rounded-2xl bg-slate-950 px-5 py-3 text-sm font-black text-white hover:bg-slate-800"
      >
        Ask Assistant
      </button>

      {result ? (
        <div className="mt-6 rounded-3xl bg-emerald-50 p-5">
          <p className="text-sm font-black text-emerald-700">
            {result.title}
          </p>

          <p className="mt-2 text-slate-700">
            {result.answer}
          </p>

          <Link
            href={result.link}
            className="mt-4 inline-flex rounded-2xl bg-emerald-500 px-5 py-3 text-sm font-black text-white hover:bg-emerald-600"
          >
            {result.linkText}
          </Link>
        </div>
      ) : null}
    </div>
  );
}