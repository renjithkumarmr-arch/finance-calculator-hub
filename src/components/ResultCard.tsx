import type { CalculatorResult } from "@/types/calculator";
import { formatCurrency, formatPercent } from "@/lib/formatters";

function renderValue(value: number | string, isPercent?: boolean) {
  if (typeof value === "string") return value;
  if (isPercent) return formatPercent(value);
  return formatCurrency(value);
}

export function ResultCard({ result }: { result: CalculatorResult }) {
  return (
    <div className="grid gap-5 lg:grid-cols-5">
      <div className="rounded-3xl bg-emerald-600 p-6 text-white lg:col-span-2">
        <p className="text-sm font-medium text-emerald-100">{result.primaryLabel}</p>
        <p className="mt-3 break-words text-3xl font-bold md:text-4xl">{renderValue(result.primaryValue)}</p>
      </div>
      <div className="rounded-3xl border bg-white p-6 lg:col-span-3">
        <h3 className="font-bold text-slate-950">Result Breakup</h3>
        <div className="mt-4 space-y-3">
          {result.rows.map((row) => (
            <div key={row.label} className="flex items-center justify-between gap-4 border-b pb-3 last:border-0 last:pb-0">
              <span className="text-sm text-slate-600">{row.label}</span>
              <span className="text-right font-semibold text-slate-950">{renderValue(row.value, row.isPercent)}</span>
            </div>
          ))}
        </div>
        {result.note && <p className="mt-4 rounded-2xl bg-amber-50 p-3 text-sm text-amber-800">{result.note}</p>}
      </div>
    </div>
  );
}
