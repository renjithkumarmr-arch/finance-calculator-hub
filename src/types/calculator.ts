export type CalculatorKey =
  | "sip"
  | "lumpsum"
  | "emi"
  | "swp"
  | "retirement"
  | "goal"
  | "cagr"
  | "fd"
  | "rd"
  | "inflation"
  | "tax"
  | "gst"
  | "home-loan-eligibility"
  | "education-planning";

export type CalculatorResult = {
  primaryLabel: string;
  primaryValue: number | string;
  rows: Array<{ label: string; value: number | string; isPercent?: boolean }>;
  note?: string;
};

export type InputType = "number" | "select";

export type InputConfig = {
  name: string;
  label: string;
  type: InputType;
  defaultValue: number | string;
  suffix?: string;
  options?: Array<{ label: string; value: string }>;
};

export type CalculatorConfig = {
  key: CalculatorKey;
  title: string;
  shortTitle: string;
  description: string;
  route: string;
  category: "Investment" | "Loan" | "Tax" | "Planning" | "Deposit";
  inputs: InputConfig[];
};
