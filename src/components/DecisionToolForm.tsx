"use client";

import { useMemo, useState } from "react";
import type { DecisionTool } from "@/data/decisionTools";
import { calculateDecision } from "@/lib/financeCalculations";

type Props = {
  tool: DecisionTool;
};

export function DecisionToolForm({ tool }: Props) {
  const initialValues = useMemo(() => {
    const values: Record<string, number> = {};

    tool.fields.forEach((field) => {
      values[field.key] = Number(field.defaultValue ?? 0);
    });

    return values;
  }, [tool]);

  const [values, setValues] = useState<Record<string, number>>(initialValues);

  const result = useMemo(() => {
    return calculateDecision(tool.key, values);
  }, [tool.key, values]);

  function updateValue(key: string, value: string) {
    setValues((current) => ({
      ...current,
      [key]: value === "" ? 0 : Number(value),
    }));
  }

  async function copyShareText() {
    const text = `${result.shareSummary}\n\nCalculated on Finance Decision Hub.`;

    try {
      await navigator.clipboard.writeText(text);
      alert("Share text copied.");
    } catch {
      alert(text);
    }
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_1.1fr]">
      <section className="rounded-3xl border bg-white p-6 shadow-sm">
        <h2 className="text-2xl font-black text-slate-950">
          Enter your details
        </h2>

        <div className="mt-6 grid gap-4">
          {tool.fields.map((field) => (
            <label key={field.key} className="block">
              <span className="text-sm font-semibold text-slate-700">
                {field.label}
              </span>

              <div className="mt-2 flex overflow-hidden rounded-2xl border bg-white">
                <input
                  type="number"
                  value={values[field.key] ?? ""}
                  onChange={(event) =>
                    updateValue(field.key, event.target.value)
                  }
                  className="w-full px-4 py-3 text-slate-950 outline-none"
                  placeholder={field.placeholder}
                />

                {field.suffix ? (
                  <span className="flex min-w-16 items-center justify-center bg-slate-50 px-3 text-sm font-semibold text-slate-500">
                    {field.suffix}
                  </span>
                ) : null}
              </div>
            </label>
          ))}
        </div>
      </section>

      <section className="rounded-3xl bg-slate-950 p-6 text-white shadow-sm">
        <p className="text-sm font-semibold text-emerald-300">
          Decision Result
        </p>

        <h2 className="mt-3 text-3xl font-black leading-tight">
          {result.headline}
        </h2>

        <p className="mt-4 text-slate-300">{result.verdict}</p>

        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          {result.items.map((item) => (
            <div key={item.label} className="rounded-2xl bg-white/10 p-4">
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                {item.label}
              </p>

              <p className="mt-2 text-xl font-black text-white">
                {item.value}
              </p>
            </div>
          ))}
        </div>

        <button
          type="button"
          onClick={copyShareText}
          className="mt-6 rounded-2xl bg-emerald-400 px-5 py-3 text-sm font-black text-slate-950 hover:bg-emerald-300"
        >
          Copy WhatsApp Share Text
        </button>

        <p className="mt-4 text-xs leading-6 text-slate-400">
          This is an indicative calculation only. Real outcomes may vary based
          on taxes, product terms, inflation, fees, returns and regulatory
          changes.
        </p>
      </section>
    </div>
  );
}