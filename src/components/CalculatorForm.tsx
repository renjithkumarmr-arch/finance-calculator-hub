"use client";

import { useMemo, useState } from "react";
import type { CalculatorConfig } from "@/types/calculator";
import { calculate, type InputValues } from "@/lib/formulas/calculators";
import { ResultCard } from "./ResultCard";

function buildInitialValues(config: CalculatorConfig): InputValues {
  return Object.fromEntries(config.inputs.map((input) => [input.name, input.defaultValue]));
}

export function CalculatorForm({ config }: { config: CalculatorConfig }) {
  const [values, setValues] = useState<InputValues>(() => buildInitialValues(config));
  const result = useMemo(() => calculate(config.key, values), [config.key, values]);

  function updateValue(name: string, value: string) {
    setValues((current) => ({ ...current, [name]: value }));
  }

  return (
    <div className="space-y-8">
      <div className="rounded-3xl border bg-white p-5 shadow-sm md:p-8">
        <div className="grid gap-4 md:grid-cols-2">
          {config.inputs.map((input) => (
            <label key={input.name} className="space-y-2">
              <span className="text-sm font-medium text-slate-700">{input.label}</span>
              {input.type === "select" ? (
                <select
                  className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100"
                  value={String(values[input.name] ?? input.defaultValue)}
                  onChange={(event) => updateValue(input.name, event.target.value)}
                >
                  {input.options?.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
                </select>
              ) : (
                <div className="relative">
                  <input
                    className="w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none transition focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100"
                    type="number"
                    value={String(values[input.name] ?? input.defaultValue)}
                    onChange={(event) => updateValue(input.name, event.target.value)}
                  />
                  {input.suffix && <span className="absolute right-4 top-3 text-sm font-medium text-slate-400">{input.suffix}</span>}
                </div>
              )}
            </label>
          ))}
        </div>
      </div>
      <ResultCard result={result} />
    </div>
  );
}
