import Link from "next/link";
import { ArrowRight, Calculator, Home, PiggyBank, ReceiptText, Target, TrendingUp } from "lucide-react";
import type { CalculatorConfig } from "@/types/calculator";

function iconFor(category: CalculatorConfig["category"]) {
  if (category === "Loan") return Home;
  if (category === "Tax") return ReceiptText;
  if (category === "Deposit") return PiggyBank;
  if (category === "Planning") return Target;
  if (category === "Investment") return TrendingUp;
  return Calculator;
}

export function CalculatorGrid({ calculators }: { calculators: CalculatorConfig[] }) {
  return (
    <section id="calculators" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {calculators.map((calculator) => {
        const Icon = iconFor(calculator.category);
        return (
          <Link key={calculator.key} href={calculator.route} className="group rounded-3xl border bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
            <div className="flex items-start justify-between gap-4">
              <span className="rounded-2xl bg-emerald-50 p-3 text-emerald-700"><Icon size={24} /></span>
              <ArrowRight className="text-slate-300 transition group-hover:text-emerald-600" />
            </div>
            <h3 className="mt-5 text-xl font-bold text-slate-950">{calculator.title}</h3>
            <p className="mt-2 text-sm leading-6 text-slate-600">{calculator.description}</p>
            <span className="mt-5 inline-flex rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">{calculator.category}</span>
          </Link>
        );
      })}
    </section>
  );
}
