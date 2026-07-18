import type { CalculatorConfig } from "@/types/calculator";

export const calculators: CalculatorConfig[] = [
  {
    key: "sip",
    title: "SIP Calculator",
    shortTitle: "SIP",
    description: "Calculate future value of monthly mutual fund investments.",
    route: "/calculators/sip",
    category: "Investment",
    inputs: [
      { name: "monthly", label: "Monthly Investment", type: "number", defaultValue: 10000 },
      { name: "rate", label: "Expected Annual Return", type: "number", defaultValue: 12, suffix: "%" },
      { name: "years", label: "Investment Period", type: "number", defaultValue: 10, suffix: "Years" }
    ]
  },
  {
    key: "lumpsum",
    title: "Lumpsum Calculator",
    shortTitle: "Lumpsum",
    description: "Calculate future value of one-time investments.",
    route: "/calculators/lumpsum",
    category: "Investment",
    inputs: [
      { name: "amount", label: "Investment Amount", type: "number", defaultValue: 100000 },
      { name: "rate", label: "Expected Annual Return", type: "number", defaultValue: 12, suffix: "%" },
      { name: "years", label: "Investment Period", type: "number", defaultValue: 10, suffix: "Years" }
    ]
  },
  {
    key: "emi",
    title: "EMI Calculator",
    shortTitle: "EMI",
    description: "Calculate loan EMI, interest and total payment.",
    route: "/calculators/emi",
    category: "Loan",
    inputs: [
      { name: "principal", label: "Loan Amount", type: "number", defaultValue: 5000000 },
      { name: "rate", label: "Interest Rate", type: "number", defaultValue: 8.5, suffix: "%" },
      { name: "years", label: "Loan Tenure", type: "number", defaultValue: 20, suffix: "Years" }
    ]
  },
  {
    key: "swp",
    title: "SWP Calculator",
    shortTitle: "SWP",
    description: "Estimate remaining corpus after monthly withdrawals.",
    route: "/calculators/swp",
    category: "Investment",
    inputs: [
      { name: "corpus", label: "Starting Corpus", type: "number", defaultValue: 5000000 },
      { name: "withdrawal", label: "Monthly Withdrawal", type: "number", defaultValue: 30000 },
      { name: "rate", label: "Expected Annual Return", type: "number", defaultValue: 8, suffix: "%" },
      { name: "years", label: "Withdrawal Period", type: "number", defaultValue: 20, suffix: "Years" }
    ]
  },
  {
    key: "retirement",
    title: "Retirement Calculator",
    shortTitle: "Retirement",
    description: "Plan required retirement corpus and monthly investment.",
    route: "/calculators/retirement",
    category: "Planning",
    inputs: [
      { name: "currentAge", label: "Current Age", type: "number", defaultValue: 35 },
      { name: "retireAge", label: "Retirement Age", type: "number", defaultValue: 60 },
      { name: "monthlyExpense", label: "Current Monthly Expense", type: "number", defaultValue: 60000 },
      { name: "inflation", label: "Inflation", type: "number", defaultValue: 6, suffix: "%" },
      { name: "returnRate", label: "Pre-retirement Return", type: "number", defaultValue: 10, suffix: "%" },
      { name: "postReturn", label: "Post-retirement Return", type: "number", defaultValue: 7, suffix: "%" },
      { name: "lifeExpectancy", label: "Life Expectancy", type: "number", defaultValue: 85 }
    ]
  },
  {
    key: "goal",
    title: "Goal Planner",
    shortTitle: "Goal",
    description: "Calculate monthly investment needed for a financial goal.",
    route: "/calculators/goal",
    category: "Planning",
    inputs: [
      { name: "goalAmount", label: "Goal Amount Today", type: "number", defaultValue: 2000000 },
      { name: "years", label: "Years to Goal", type: "number", defaultValue: 8 },
      { name: "rate", label: "Expected Annual Return", type: "number", defaultValue: 12, suffix: "%" },
      { name: "inflation", label: "Inflation", type: "number", defaultValue: 6, suffix: "%" }
    ]
  },
  {
    key: "cagr",
    title: "CAGR Calculator",
    shortTitle: "CAGR",
    description: "Calculate compound annual growth rate.",
    route: "/calculators/cagr",
    category: "Investment",
    inputs: [
      { name: "initial", label: "Initial Value", type: "number", defaultValue: 100000 },
      { name: "final", label: "Final Value", type: "number", defaultValue: 250000 },
      { name: "years", label: "Period", type: "number", defaultValue: 5, suffix: "Years" }
    ]
  },
  {
    key: "fd",
    title: "FD Calculator",
    shortTitle: "FD",
    description: "Calculate fixed deposit maturity value.",
    route: "/calculators/fd",
    category: "Deposit",
    inputs: [
      { name: "principal", label: "Principal", type: "number", defaultValue: 100000 },
      { name: "rate", label: "Interest Rate", type: "number", defaultValue: 7, suffix: "%" },
      { name: "years", label: "Tenure", type: "number", defaultValue: 5, suffix: "Years" },
      { name: "compound", label: "Compounding per Year", type: "number", defaultValue: 4 }
    ]
  },
  {
    key: "rd",
    title: "RD Calculator",
    shortTitle: "RD",
    description: "Calculate recurring deposit maturity value.",
    route: "/calculators/rd",
    category: "Deposit",
    inputs: [
      { name: "monthly", label: "Monthly Deposit", type: "number", defaultValue: 10000 },
      { name: "rate", label: "Interest Rate", type: "number", defaultValue: 7, suffix: "%" },
      { name: "years", label: "Tenure", type: "number", defaultValue: 5, suffix: "Years" }
    ]
  },
  {
    key: "inflation",
    title: "Inflation Calculator",
    shortTitle: "Inflation",
    description: "Estimate future cost after inflation.",
    route: "/calculators/inflation",
    category: "Planning",
    inputs: [
      { name: "currentCost", label: "Current Cost", type: "number", defaultValue: 100000 },
      { name: "inflation", label: "Inflation Rate", type: "number", defaultValue: 6, suffix: "%" },
      { name: "years", label: "Period", type: "number", defaultValue: 10, suffix: "Years" }
    ]
  },
  {
    key: "tax",
    title: "Tax Calculator",
    shortTitle: "Tax",
    description: "Estimate income tax under old or new regime.",
    route: "/calculators/tax",
    category: "Tax",
    inputs: [
      { name: "regime", label: "Tax Regime", type: "select", defaultValue: "new", options: [{ label: "New Regime", value: "new" }, { label: "Old Regime", value: "old" }] },
      { name: "income", label: "Annual Income", type: "number", defaultValue: 1200000 },
      { name: "deductions", label: "Old Regime Deductions", type: "number", defaultValue: 150000 }
    ]
  },
  {
    key: "gst",
    title: "GST Calculator",
    shortTitle: "GST",
    description: "Add or remove GST from an amount.",
    route: "/calculators/gst",
    category: "Tax",
    inputs: [
      { name: "mode", label: "Mode", type: "select", defaultValue: "add", options: [{ label: "Add GST", value: "add" }, { label: "Remove GST", value: "remove" }] },
      { name: "amount", label: "Amount", type: "number", defaultValue: 10000 },
      { name: "gstRate", label: "GST Rate", type: "number", defaultValue: 18, suffix: "%" }
    ]
  },
  {
    key: "home-loan-eligibility",
    title: "Home Loan Eligibility",
    shortTitle: "Home Loan",
    description: "Estimate home loan eligibility using income and obligations.",
    route: "/calculators/home-loan-eligibility",
    category: "Loan",
    inputs: [
      { name: "monthlyIncome", label: "Monthly Income", type: "number", defaultValue: 150000 },
      { name: "existingEmi", label: "Existing Monthly EMI", type: "number", defaultValue: 20000 },
      { name: "rate", label: "Interest Rate", type: "number", defaultValue: 8.5, suffix: "%" },
      { name: "years", label: "Tenure", type: "number", defaultValue: 20, suffix: "Years" },
      { name: "foir", label: "FOIR", type: "number", defaultValue: 50, suffix: "%" }
    ]
  },
  {
    key: "education-planning",
    title: "Education Planning",
    shortTitle: "Education",
    description: "Plan future education cost and required monthly investment.",
    route: "/calculators/education-planning",
    category: "Planning",
    inputs: [
      { name: "currentCost", label: "Current Education Cost", type: "number", defaultValue: 800000 },
      { name: "years", label: "Years to Education", type: "number", defaultValue: 10 },
      { name: "inflation", label: "Education Inflation", type: "number", defaultValue: 8, suffix: "%" },
      { name: "returnRate", label: "Expected Return", type: "number", defaultValue: 12, suffix: "%" }
    ]
  }
];

export function getCalculatorByKey(key: string) {
  return calculators.find((calculator) => calculator.key === key);
}
