export function monthlyRate(annualRatePercent: number): number {
  return annualRatePercent / 100 / 12;
}

export function yearsToMonths(years: number): number {
  return Math.max(0, years * 12);
}

export function futureValue(amount: number, annualRatePercent: number, years: number): number {
  return amount * Math.pow(1 + annualRatePercent / 100, years);
}

export function sipFutureValue(monthlyInvestment: number, annualRatePercent: number, years: number): number {
  const r = monthlyRate(annualRatePercent);
  const n = yearsToMonths(years);
  if (n <= 0) return 0;
  if (r === 0) return monthlyInvestment * n;
  return monthlyInvestment * ((Math.pow(1 + r, n) - 1) / r) * (1 + r);
}

export function sipRequired(targetAmount: number, annualRatePercent: number, years: number): number {
  const r = monthlyRate(annualRatePercent);
  const n = yearsToMonths(years);
  if (n <= 0) return 0;
  if (r === 0) return targetAmount / n;
  return targetAmount * r / ((Math.pow(1 + r, n) - 1) * (1 + r));
}
