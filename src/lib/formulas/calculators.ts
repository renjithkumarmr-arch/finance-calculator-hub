import type { CalculatorKey, CalculatorResult } from "@/types/calculator";
import { futureValue, monthlyRate, sipFutureValue, sipRequired, yearsToMonths } from "./common";

export type InputValues = Record<string, number | string>;

const n = (value: number | string | undefined): number => Number(value || 0);

function calculateSIP(i: InputValues): CalculatorResult {
  const monthly = n(i.monthly);
  const years = n(i.years);
  const invested = monthly * yearsToMonths(years);
  const maturity = sipFutureValue(monthly, n(i.rate), years);
  return {
    primaryLabel: "Maturity Value",
    primaryValue: maturity,
    rows: [
      { label: "Total Invested", value: invested },
      { label: "Estimated Returns", value: maturity - invested },
      { label: "Maturity Value", value: maturity }
    ]
  };
}

function calculateLumpsum(i: InputValues): CalculatorResult {
  const invested = n(i.amount);
  const maturity = futureValue(invested, n(i.rate), n(i.years));
  return {
    primaryLabel: "Maturity Value",
    primaryValue: maturity,
    rows: [
      { label: "Total Invested", value: invested },
      { label: "Estimated Returns", value: maturity - invested },
      { label: "Maturity Value", value: maturity }
    ]
  };
}

function calculateEMI(i: InputValues): CalculatorResult {
  const principal = n(i.principal);
  const r = monthlyRate(n(i.rate));
  const months = yearsToMonths(n(i.years));
  if (months <= 0) return { primaryLabel: "Monthly EMI", primaryValue: 0, rows: [] };
  const emi = r === 0 ? principal / months : principal * r * Math.pow(1 + r, months) / (Math.pow(1 + r, months) - 1);
  return {
    primaryLabel: "Monthly EMI",
    primaryValue: emi,
    rows: [
      { label: "Loan Amount", value: principal },
      { label: "Total Interest", value: emi * months - principal },
      { label: "Total Payment", value: emi * months }
    ]
  };
}

function calculateSWP(i: InputValues): CalculatorResult {
  const r = monthlyRate(n(i.rate));
  const months = yearsToMonths(n(i.years));
  const withdrawal = n(i.withdrawal);
  let balance = n(i.corpus);
  let totalWithdrawn = 0;
  let survivedMonths = 0;

  for (let month = 1; month <= months; month++) {
    balance = balance * (1 + r) - withdrawal;
    totalWithdrawn += withdrawal;
    survivedMonths = month;
    if (balance <= 0) {
      balance = 0;
      break;
    }
  }

  return {
    primaryLabel: "Remaining Corpus",
    primaryValue: balance,
    rows: [
      { label: "Total Withdrawn", value: totalWithdrawn },
      { label: "Corpus Survived Months", value: survivedMonths },
      { label: "Remaining Corpus", value: balance }
    ]
  };
}

function calculateRetirement(i: InputValues): CalculatorResult {
  const currentAge = n(i.currentAge);
  const retireAge = n(i.retireAge);
  const lifeExpectancy = n(i.lifeExpectancy);
  const yearsToRetire = Math.max(0, retireAge - currentAge);
  const retirementYears = Math.max(1, lifeExpectancy - retireAge);
  const monthlyExpenseAtRetirement = n(i.monthlyExpense) * Math.pow(1 + n(i.inflation) / 100, yearsToRetire);
  const annualExpenseAtRetirement = monthlyExpenseAtRetirement * 12;
  const realReturn = ((1 + n(i.postReturn) / 100) / (1 + n(i.inflation) / 100)) - 1;
  const corpus = realReturn === 0
    ? annualExpenseAtRetirement * retirementYears
    : annualExpenseAtRetirement * (1 - Math.pow(1 + realReturn, -retirementYears)) / realReturn;
  const monthlySip = sipRequired(corpus, n(i.returnRate), yearsToRetire);

  return {
    primaryLabel: "Required Retirement Corpus",
    primaryValue: corpus,
    rows: [
      { label: "Monthly Expense at Retirement", value: monthlyExpenseAtRetirement },
      { label: "Required Corpus", value: corpus },
      { label: "Monthly SIP Needed", value: monthlySip }
    ]
  };
}

function calculateGoal(i: InputValues): CalculatorResult {
  const futureGoal = n(i.goalAmount) * Math.pow(1 + n(i.inflation) / 100, n(i.years));
  const monthlySip = sipRequired(futureGoal, n(i.rate), n(i.years));
  return {
    primaryLabel: "Monthly SIP Needed",
    primaryValue: monthlySip,
    rows: [
      { label: "Goal Amount Today", value: n(i.goalAmount) },
      { label: "Inflation Adjusted Goal", value: futureGoal },
      { label: "Monthly SIP Needed", value: monthlySip }
    ]
  };
}

function calculateCAGR(i: InputValues): CalculatorResult {
  const initial = n(i.initial);
  const final = n(i.final);
  const years = n(i.years);
  const cagr = initial > 0 && years > 0 ? (Math.pow(final / initial, 1 / years) - 1) * 100 : 0;
  return {
    primaryLabel: "CAGR",
    primaryValue: `${cagr.toFixed(2)}%`,
    rows: [
      { label: "Initial Value", value: initial },
      { label: "Final Value", value: final },
      { label: "Annualized Return", value: cagr, isPercent: true }
    ]
  };
}

function calculateFD(i: InputValues): CalculatorResult {
  const principal = n(i.principal);
  const compounding = Math.max(1, n(i.compound));
  const maturity = principal * Math.pow(1 + (n(i.rate) / 100) / compounding, compounding * n(i.years));
  return {
    primaryLabel: "Maturity Value",
    primaryValue: maturity,
    rows: [
      { label: "Principal", value: principal },
      { label: "Interest Earned", value: maturity - principal },
      { label: "Maturity Value", value: maturity }
    ]
  };
}

function calculateRD(i: InputValues): CalculatorResult {
  const monthly = n(i.monthly);
  const years = n(i.years);
  const invested = monthly * yearsToMonths(years);
  const maturity = sipFutureValue(monthly, n(i.rate), years);
  return {
    primaryLabel: "Maturity Value",
    primaryValue: maturity,
    rows: [
      { label: "Total Deposit", value: invested },
      { label: "Interest Earned", value: maturity - invested },
      { label: "Maturity Value", value: maturity }
    ]
  };
}

function calculateInflation(i: InputValues): CalculatorResult {
  const currentCost = n(i.currentCost);
  const futureCost = currentCost * Math.pow(1 + n(i.inflation) / 100, n(i.years));
  return {
    primaryLabel: "Future Cost",
    primaryValue: futureCost,
    rows: [
      { label: "Current Cost", value: currentCost },
      { label: "Cost Increase", value: futureCost - currentCost },
      { label: "Future Cost", value: futureCost }
    ]
  };
}

function calculateTax(i: InputValues): CalculatorResult {
  const regime = String(i.regime || "new");
  const income = n(i.income);
  const taxable = Math.max(0, income - (regime === "old" ? n(i.deductions) : 75000));
  const slabs = regime === "new"
    ? [[400000, 0], [800000, 0.05], [1200000, 0.10], [1600000, 0.15], [2000000, 0.20], [2400000, 0.25], [Infinity, 0.30]]
    : [[250000, 0], [500000, 0.05], [1000000, 0.20], [Infinity, 0.30]];

  let tax = 0;
  let previousLimit = 0;
  for (const [limit, rate] of slabs) {
    if (taxable > previousLimit) {
      tax += (Math.min(taxable, limit) - previousLimit) * rate;
    }
    previousLimit = limit;
  }

  if (regime === "new" && taxable <= 1200000) tax = 0;
  if (regime === "old" && taxable <= 500000) tax = 0;
  const cess = tax * 0.04;

  return {
    primaryLabel: "Estimated Tax",
    primaryValue: tax + cess,
    rows: [
      { label: "Taxable Income", value: taxable },
      { label: "Income Tax", value: tax },
      { label: "Cess 4%", value: cess },
      { label: "Total Estimated Tax", value: tax + cess }
    ],
    note: "Validate current tax slabs, surcharge, rebate and deductions before production release."
  };
}

function calculateGST(i: InputValues): CalculatorResult {
  const amount = n(i.amount);
  const rate = n(i.gstRate) / 100;
  const mode = String(i.mode || "add");

  if (mode === "remove") {
    const base = amount / (1 + rate);
    const gst = amount - base;
    return {
      primaryLabel: "Base Amount",
      primaryValue: base,
      rows: [
        { label: "Base Amount", value: base },
        { label: "GST Amount", value: gst },
        { label: "Gross Amount", value: amount }
      ]
    };
  }

  const gst = amount * rate;
  return {
    primaryLabel: "Gross Amount",
    primaryValue: amount + gst,
    rows: [
      { label: "Base Amount", value: amount },
      { label: "GST Amount", value: gst },
      { label: "Gross Amount", value: amount + gst }
    ]
  };
}

function calculateHomeLoanEligibility(i: InputValues): CalculatorResult {
  const availableEmi = Math.max(0, n(i.monthlyIncome) * n(i.foir) / 100 - n(i.existingEmi));
  const r = monthlyRate(n(i.rate));
  const months = yearsToMonths(n(i.years));
  const eligibleLoan = r === 0 ? availableEmi * months : availableEmi * (Math.pow(1 + r, months) - 1) / (r * Math.pow(1 + r, months));
  return {
    primaryLabel: "Eligible Loan Amount",
    primaryValue: eligibleLoan,
    rows: [
      { label: "Available EMI", value: availableEmi },
      { label: "Eligible Loan Amount", value: eligibleLoan }
    ]
  };
}

function calculateEducation(i: InputValues): CalculatorResult {
  const futureCost = n(i.currentCost) * Math.pow(1 + n(i.inflation) / 100, n(i.years));
  const monthlySip = sipRequired(futureCost, n(i.returnRate), n(i.years));
  return {
    primaryLabel: "Monthly SIP Needed",
    primaryValue: monthlySip,
    rows: [
      { label: "Future Education Cost", value: futureCost },
      { label: "Monthly SIP Needed", value: monthlySip }
    ]
  };
}

export function calculate(key: CalculatorKey, values: InputValues): CalculatorResult {
  switch (key) {
    case "sip": return calculateSIP(values);
    case "lumpsum": return calculateLumpsum(values);
    case "emi": return calculateEMI(values);
    case "swp": return calculateSWP(values);
    case "retirement": return calculateRetirement(values);
    case "goal": return calculateGoal(values);
    case "cagr": return calculateCAGR(values);
    case "fd": return calculateFD(values);
    case "rd": return calculateRD(values);
    case "inflation": return calculateInflation(values);
    case "tax": return calculateTax(values);
    case "gst": return calculateGST(values);
    case "home-loan-eligibility": return calculateHomeLoanEligibility(values);
    case "education-planning": return calculateEducation(values);
    default: return { primaryLabel: "Result", primaryValue: 0, rows: [] };
  }
}
