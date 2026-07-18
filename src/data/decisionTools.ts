export type FieldType = "number" | "text";

export type DecisionField = {
  key: string;
  label: string;
  type: FieldType;
  placeholder?: string;
  suffix?: string;
  defaultValue?: number | string;
};

export type DecisionTool = {
  key: string;
  title: string;
  shortTitle: string;
  category: string;
  description: string;
  shareText: string;
  fields: DecisionField[];
};

export const decisionTools: DecisionTool[] = [
  {
    key: "compare-home-loans",
    title: "Compare Two Home Loans",
    shortTitle: "Home Loan Compare",
    category: "Borrow Smarter",
    description: "Compare two home loan offers by EMI, total interest, total repayment and savings.",
    shareText: "Compare home loans and see which one saves more money.",
    fields: [
      { key: "loanA", label: "Loan A Amount", type: "number", suffix: "?", defaultValue: 6000000 },
      { key: "rateA", label: "Loan A Interest Rate", type: "number", suffix: "%", defaultValue: 8.6 },
      { key: "tenureA", label: "Loan A Tenure", type: "number", suffix: "Years", defaultValue: 20 },
      { key: "loanB", label: "Loan B Amount", type: "number", suffix: "?", defaultValue: 6000000 },
      { key: "rateB", label: "Loan B Interest Rate", type: "number", suffix: "%", defaultValue: 8.3 },
      { key: "tenureB", label: "Loan B Tenure", type: "number", suffix: "Years", defaultValue: 20 }
    ]
  },
  {
    key: "compare-sips",
    title: "Compare Two SIP Plans",
    shortTitle: "SIP Compare",
    category: "Invest Wisely",
    description: "Compare two SIP strategies and see the long-term wealth difference.",
    shareText: "Compare SIP plans and see the wealth gap over time.",
    fields: [
      { key: "sipA", label: "SIP A Monthly Investment", type: "number", suffix: "?", defaultValue: 10000 },
      { key: "sipB", label: "SIP B Monthly Investment", type: "number", suffix: "?", defaultValue: 15000 },
      { key: "returnRate", label: "Expected Annual Return", type: "number", suffix: "%", defaultValue: 12 },
      { key: "years", label: "Investment Period", type: "number", suffix: "Years", defaultValue: 15 }
    ]
  },
  {
    key: "compare-salary-offers",
    title: "Compare Two Salary Offers",
    shortTitle: "Salary Offer Compare",
    category: "Plan Better",
    description: "Compare two job offers by estimated monthly take-home and annual difference.",
    shareText: "Compare two salary offers before accepting a job.",
    fields: [
      { key: "ctcA", label: "Offer A CTC", type: "number", suffix: "?", defaultValue: 1800000 },
      { key: "ctcB", label: "Offer B CTC", type: "number", suffix: "?", defaultValue: 2200000 },
      { key: "taxRate", label: "Estimated Tax Rate", type: "number", suffix: "%", defaultValue: 20 },
      { key: "deductions", label: "Annual Deductions", type: "number", suffix: "?", defaultValue: 50000 }
    ]
  },
  {
    key: "fire-calculator",
    title: "FIRE Calculator",
    shortTitle: "FIRE Calculator",
    category: "Invest Wisely",
    description: "Find your financial independence corpus and estimated years to FIRE.",
    shareText: "Find when you can become financially independent.",
    fields: [
      { key: "age", label: "Current Age", type: "number", suffix: "Years", defaultValue: 35 },
      { key: "monthlyExpense", label: "Current Monthly Expense", type: "number", suffix: "?", defaultValue: 80000 },
      { key: "currentSavings", label: "Current Investments", type: "number", suffix: "?", defaultValue: 2000000 },
      { key: "monthlyInvestment", label: "Monthly Investment", type: "number", suffix: "?", defaultValue: 50000 },
      { key: "returnRate", label: "Expected Return", type: "number", suffix: "%", defaultValue: 10 },
      { key: "withdrawalRate", label: "Safe Withdrawal Rate", type: "number", suffix: "%", defaultValue: 4 }
    ]
  },
  {
    key: "retirement-planner",
    title: "Retirement Planner",
    shortTitle: "Retirement Planner",
    category: "Plan Better",
    description: "Estimate retirement corpus, future monthly expenses and required SIP.",
    shareText: "Plan your retirement corpus and required monthly investment.",
    fields: [
      { key: "age", label: "Current Age", type: "number", suffix: "Years", defaultValue: 35 },
      { key: "retirementAge", label: "Retirement Age", type: "number", suffix: "Years", defaultValue: 60 },
      { key: "monthlyExpense", label: "Current Monthly Expense", type: "number", suffix: "?", defaultValue: 70000 },
      { key: "currentSavings", label: "Current Retirement Savings", type: "number", suffix: "?", defaultValue: 1000000 },
      { key: "returnRate", label: "Expected Return", type: "number", suffix: "%", defaultValue: 10 },
      { key: "inflation", label: "Inflation", type: "number", suffix: "%", defaultValue: 6 }
    ]
  },
  {
    key: "wealth-projection",
    title: "Wealth Projection",
    shortTitle: "Wealth Projection",
    category: "Invest Wisely",
    description: "Visualize expected wealth over 5, 10, 15, 20 and 25 years.",
    shareText: "Project your future wealth based on investments.",
    fields: [
      { key: "currentInvestment", label: "Current Investment", type: "number", suffix: "?", defaultValue: 500000 },
      { key: "monthlyInvestment", label: "Monthly Investment", type: "number", suffix: "?", defaultValue: 25000 },
      { key: "returnRate", label: "Expected Return", type: "number", suffix: "%", defaultValue: 12 }
    ]
  },
  {
    key: "child-education-planner",
    title: "Child Education Planner",
    shortTitle: "Child Education",
    category: "Plan Better",
    description: "Estimate future education cost and monthly SIP needed.",
    shareText: "Plan your child's future education cost.",
    fields: [
      { key: "childAge", label: "Child Current Age", type: "number", suffix: "Years", defaultValue: 5 },
      { key: "educationAge", label: "Education Start Age", type: "number", suffix: "Years", defaultValue: 18 },
      { key: "currentCost", label: "Current Education Cost", type: "number", suffix: "?", defaultValue: 2500000 },
      { key: "inflation", label: "Education Inflation", type: "number", suffix: "%", defaultValue: 8 },
      { key: "returnRate", label: "Expected Return", type: "number", suffix: "%", defaultValue: 12 }
    ]
  },
  {
    key: "car-affordability",
    title: "Car Affordability Calculator",
    shortTitle: "Car Affordability",
    category: "Borrow Smarter",
    description: "Check the safe car budget and EMI based on income and existing commitments.",
    shareText: "Check how much car you can safely afford.",
    fields: [
      { key: "monthlyIncome", label: "Monthly Take-home Income", type: "number", suffix: "?", defaultValue: 150000 },
      { key: "existingEmi", label: "Existing Monthly EMI", type: "number", suffix: "?", defaultValue: 20000 },
      { key: "downPayment", label: "Available Down Payment", type: "number", suffix: "?", defaultValue: 300000 },
      { key: "interestRate", label: "Car Loan Interest Rate", type: "number", suffix: "%", defaultValue: 9 },
      { key: "tenure", label: "Loan Tenure", type: "number", suffix: "Years", defaultValue: 5 }
    ]
  },
  {
    key: "rent-vs-buy",
    title: "Rent vs Buy Calculator",
    shortTitle: "Rent vs Buy",
    category: "Plan Better",
    description: "Compare renting and buying based on rent, home price, loan and appreciation.",
    shareText: "Find whether renting or buying makes more sense.",
    fields: [
      { key: "homePrice", label: "Home Price", type: "number", suffix: "?", defaultValue: 8000000 },
      { key: "monthlyRent", label: "Monthly Rent", type: "number", suffix: "?", defaultValue: 30000 },
      { key: "downPayment", label: "Down Payment", type: "number", suffix: "?", defaultValue: 1600000 },
      { key: "interestRate", label: "Home Loan Interest Rate", type: "number", suffix: "%", defaultValue: 8.5 },
      { key: "tenure", label: "Loan Tenure", type: "number", suffix: "Years", defaultValue: 20 },
      { key: "propertyGrowth", label: "Property Growth", type: "number", suffix: "%", defaultValue: 5 }
    ]
  },
  {
    key: "loan-prepayment-optimizer",
    title: "Loan Prepayment Optimizer",
    shortTitle: "Prepayment Optimizer",
    category: "Borrow Smarter",
    description: "See how much interest and time you can save with extra EMI or yearly prepayment.",
    shareText: "Find how much home loan interest you can save by prepaying.",
    fields: [
      { key: "loanAmount", label: "Outstanding Loan Amount", type: "number", suffix: "?", defaultValue: 5000000 },
      { key: "interestRate", label: "Interest Rate", type: "number", suffix: "%", defaultValue: 8.5 },
      { key: "remainingYears", label: "Remaining Tenure", type: "number", suffix: "Years", defaultValue: 18 },
      { key: "extraMonthly", label: "Extra Monthly Payment", type: "number", suffix: "?", defaultValue: 5000 }
    ]
  }
];

export function getDecisionToolByKey(key: string) {
  return decisionTools.find((tool) => tool.key === key);
}
