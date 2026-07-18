export type ResultItem = {
  label: string;
  value: string;
};

export type CalculationResult = {
  headline: string;
  verdict: string;
  items: ResultItem[];
  shareSummary: string;
};

function formatINR(value: number) {
  if (!Number.isFinite(value)) return "₹0";

  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);
}

function emi(principal: number, annualRate: number, years: number) {
  const monthlyRate = annualRate / 12 / 100;
  const months = years * 12;

  if (months <= 0) return 0;

  if (monthlyRate === 0) {
    return principal / months;
  }

  return (
    principal *
    monthlyRate *
    Math.pow(1 + monthlyRate, months)
  ) / (Math.pow(1 + monthlyRate, months) - 1);
}

function sipFutureValue(monthly: number, annualReturn: number, years: number) {
  const monthlyRate = annualReturn / 12 / 100;
  const months = years * 12;

  if (months <= 0) return 0;

  if (monthlyRate === 0) {
    return monthly * months;
  }

  return (
    monthly *
    ((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate) *
    (1 + monthlyRate)
  );
}

function requiredSip(target: number, annualReturn: number, years: number) {
  const monthlyRate = annualReturn / 12 / 100;
  const months = years * 12;

  if (target <= 0 || months <= 0) return 0;

  if (monthlyRate === 0) {
    return target / months;
  }

  return (
    target /
    (((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate) *
      (1 + monthlyRate))
  );
}

function futureValuePresentAmount(
  amount: number,
  annualRate: number,
  years: number
) {
  if (years <= 0) return amount;
  return amount * Math.pow(1 + annualRate / 100, years);
}

function futureValueInvestment(
  current: number,
  monthly: number,
  annualReturn: number,
  years: number
) {
  return (
    futureValuePresentAmount(current, annualReturn, years) +
    sipFutureValue(monthly, annualReturn, years)
  );
}

export function calculateDecision(
  toolKey: string,
  input: Record<string, number>
): CalculationResult {
  switch (toolKey) {
    case "compare-home-loans": {
      const emiA = emi(input.loanA, input.rateA, input.tenureA);
      const emiB = emi(input.loanB, input.rateB, input.tenureB);

      const totalA = emiA * input.tenureA * 12;
      const totalB = emiB * input.tenureB * 12;

      const interestA = totalA - input.loanA;
      const interestB = totalB - input.loanB;
      const saving = Math.abs(totalA - totalB);
      const winner = totalA <= totalB ? "Loan A" : "Loan B";

      return {
        headline: `${winner} looks better by ${formatINR(saving)}`,
        verdict: `${winner} has the lower total repayment based on the current inputs.`,
        items: [
          { label: "Loan A EMI", value: formatINR(emiA) },
          { label: "Loan B EMI", value: formatINR(emiB) },
          { label: "Loan A Total Interest", value: formatINR(interestA) },
          { label: "Loan B Total Interest", value: formatINR(interestB) },
          { label: "Estimated Saving", value: formatINR(saving) },
        ],
        shareSummary: `I compared two home loans. ${winner} may save around ${formatINR(
          saving
        )}.`,
      };
    }

    case "compare-sips": {
      const valueA = sipFutureValue(input.sipA, input.returnRate, input.years);
      const valueB = sipFutureValue(input.sipB, input.returnRate, input.years);
      const gap = Math.abs(valueB - valueA);
      const winner = valueB >= valueA ? "SIP B" : "SIP A";

      return {
        headline: `${winner} may create ${formatINR(gap)} more wealth`,
        verdict:
          "A small monthly increase can create a large long-term difference because of compounding.",
        items: [
          { label: "SIP A Future Value", value: formatINR(valueA) },
          { label: "SIP B Future Value", value: formatINR(valueB) },
          { label: "Wealth Difference", value: formatINR(gap) },
          { label: "Investment Period", value: `${input.years} years` },
        ],
        shareSummary: `SIP comparison result: ${winner} may create ${formatINR(
          gap
        )} more wealth.`,
      };
    }

    case "compare-salary-offers": {
      const taxableA = Math.max(input.ctcA - input.deductions, 0);
      const taxableB = Math.max(input.ctcB - input.deductions, 0);

      const taxA = (taxableA * input.taxRate) / 100;
      const taxB = (taxableB * input.taxRate) / 100;

      const netA = input.ctcA - taxA;
      const netB = input.ctcB - taxB;
      const monthlyA = netA / 12;
      const monthlyB = netB / 12;
      const gap = Math.abs(netB - netA);
      const winner = netB >= netA ? "Offer B" : "Offer A";

      return {
        headline: `${winner} gives around ${formatINR(gap)} more per year`,
        verdict:
          "Do not compare only CTC. Compare estimated take-home, deductions, variable pay and benefits.",
        items: [
          { label: "Offer A Monthly Take-home", value: formatINR(monthlyA) },
          { label: "Offer B Monthly Take-home", value: formatINR(monthlyB) },
          { label: "Offer A Annual Net", value: formatINR(netA) },
          { label: "Offer B Annual Net", value: formatINR(netB) },
          { label: "Annual Difference", value: formatINR(gap) },
        ],
        shareSummary: `Salary comparison result: ${winner} may give ${formatINR(
          gap
        )} more per year.`,
      };
    }

    case "fire-calculator": {
      const annualExpense = input.monthlyExpense * 12;
      const corpusRequired = annualExpense / (input.withdrawalRate / 100);

      let years = 0;
      let corpus = input.currentSavings;

      while (corpus < corpusRequired && years < 80) {
        corpus = futureValueInvestment(
          corpus,
          input.monthlyInvestment,
          input.returnRate,
          1
        );
        years += 1;
      }

      return {
        headline: `You may reach FIRE in around ${years} years`,
        verdict: `Estimated financial independence age is ${
          input.age + years
        }.`,
        items: [
          { label: "FIRE Corpus Required", value: formatINR(corpusRequired) },
          { label: "Current Investments", value: formatINR(input.currentSavings) },
          { label: "Monthly Investment", value: formatINR(input.monthlyInvestment) },
          { label: "Estimated FIRE Age", value: `${input.age + years} years` },
        ],
        shareSummary: `FIRE estimate: I may become financially independent in around ${years} years.`,
      };
    }

    case "retirement-planner": {
      const yearsToRetire = input.retirementAge - input.age;
      const futureMonthlyExpense =
        input.monthlyExpense *
        Math.pow(1 + input.inflation / 100, yearsToRetire);

      const retirementCorpus = futureMonthlyExpense * 12 * 25;
      const currentFutureValue = futureValuePresentAmount(
        input.currentSavings,
        input.returnRate,
        yearsToRetire
      );

      const needed = Math.max(retirementCorpus - currentFutureValue, 0);
      const monthlySip = requiredSip(needed, input.returnRate, yearsToRetire);

      return {
        headline: `You may need around ${formatINR(
          retirementCorpus
        )} for retirement`,
        verdict: `Estimated required monthly investment is ${formatINR(
          monthlySip
        )}.`,
        items: [
          { label: "Years to Retirement", value: `${yearsToRetire} years` },
          { label: "Future Monthly Expense", value: formatINR(futureMonthlyExpense) },
          { label: "Retirement Corpus Needed", value: formatINR(retirementCorpus) },
          { label: "Required Monthly SIP", value: formatINR(monthlySip) },
        ],
        shareSummary: `Retirement estimate: Required corpus may be around ${formatINR(
          retirementCorpus
        )}.`,
      };
    }

    case "wealth-projection": {
      const value5 = futureValueInvestment(
        input.currentInvestment,
        input.monthlyInvestment,
        input.returnRate,
        5
      );
      const value10 = futureValueInvestment(
        input.currentInvestment,
        input.monthlyInvestment,
        input.returnRate,
        10
      );
      const value15 = futureValueInvestment(
        input.currentInvestment,
        input.monthlyInvestment,
        input.returnRate,
        15
      );
      const value20 = futureValueInvestment(
        input.currentInvestment,
        input.monthlyInvestment,
        input.returnRate,
        20
      );
      const value25 = futureValueInvestment(
        input.currentInvestment,
        input.monthlyInvestment,
        input.returnRate,
        25
      );

      return {
        headline: `You may build ${formatINR(value20)} in 20 years`,
        verdict:
          "Long-term wealth grows meaningfully when monthly investments are continued consistently.",
        items: [
          { label: "After 5 Years", value: formatINR(value5) },
          { label: "After 10 Years", value: formatINR(value10) },
          { label: "After 15 Years", value: formatINR(value15) },
          { label: "After 20 Years", value: formatINR(value20) },
          { label: "After 25 Years", value: formatINR(value25) },
        ],
        shareSummary: `Wealth projection: I may build ${formatINR(
          value20
        )} in 20 years.`,
      };
    }

    case "child-education-planner": {
      const years = input.educationAge - input.childAge;
      const futureCost =
        input.currentCost * Math.pow(1 + input.inflation / 100, years);

      const monthlySip = requiredSip(futureCost, input.returnRate, years);

      return {
        headline: `Future education cost may be ${formatINR(futureCost)}`,
        verdict: `You may need to invest around ${formatINR(
          monthlySip
        )} per month.`,
        items: [
          { label: "Years Available", value: `${years} years` },
          { label: "Current Cost", value: formatINR(input.currentCost) },
          { label: "Future Education Cost", value: formatINR(futureCost) },
          { label: "Required Monthly SIP", value: formatINR(monthlySip) },
        ],
        shareSummary: `Child education estimate: Future cost may be ${formatINR(
          futureCost
        )}.`,
      };
    }

    case "car-affordability": {
      const maxTotalEmi = input.monthlyIncome * 0.25;
      const safeCarEmi = Math.max(maxTotalEmi - input.existingEmi, 0);
      const months = input.tenure * 12;
      const monthlyRate = input.interestRate / 12 / 100;

      const affordableLoan =
        monthlyRate === 0
          ? safeCarEmi * months
          : safeCarEmi *
            ((Math.pow(1 + monthlyRate, months) - 1) /
              (monthlyRate * Math.pow(1 + monthlyRate, months)));

      const carBudget = affordableLoan + input.downPayment;

      return {
        headline: `Safe car budget is around ${formatINR(carBudget)}`,
        verdict:
          "A practical rule is to keep total EMIs within a safe percentage of monthly take-home income.",
        items: [
          { label: "Safe Car EMI", value: formatINR(safeCarEmi) },
          { label: "Affordable Loan Amount", value: formatINR(affordableLoan) },
          { label: "Down Payment", value: formatINR(input.downPayment) },
          { label: "Recommended Car Budget", value: formatINR(carBudget) },
        ],
        shareSummary: `Car affordability result: Safe car budget may be around ${formatINR(
          carBudget
        )}.`,
      };
    }

    case "rent-vs-buy": {
      const loanAmount = input.homePrice - input.downPayment;
      const monthlyEmi = emi(loanAmount, input.interestRate, input.tenure);
      const totalRent10Years = input.monthlyRent * 12 * 10;
      const propertyValue10Years =
        input.homePrice * Math.pow(1 + input.propertyGrowth / 100, 10);
      const paidEmi10Years = monthlyEmi * 12 * 10;

      const buyGain =
        propertyValue10Years - paidEmi10Years - input.downPayment;
      const rentSaving =
        paidEmi10Years + input.downPayment - totalRent10Years;

      const resultVerdict =
        buyGain > rentSaving
          ? "Buying looks better over 10 years"
          : "Renting looks better over 10 years";

      return {
        headline: resultVerdict,
        verdict:
          "This is a simplified comparison. Include maintenance, tax, investment returns and location risk before deciding.",
        items: [
          { label: "Estimated Home Loan EMI", value: formatINR(monthlyEmi) },
          { label: "10-Year Rent Paid", value: formatINR(totalRent10Years) },
          {
            label: "Estimated Property Value After 10 Years",
            value: formatINR(propertyValue10Years),
          },
          { label: "10-Year EMI Paid", value: formatINR(paidEmi10Years) },
        ],
        shareSummary: `Rent vs Buy result: ${resultVerdict}.`,
      };
    }

    case "loan-prepayment-optimizer": {
      const normalEmi = emi(
        input.loanAmount,
        input.interestRate,
        input.remainingYears
      );
      const extraEmi = normalEmi + input.extraMonthly;

      let balance = input.loanAmount;
      let months = 0;
      let totalPaid = 0;
      const monthlyRate = input.interestRate / 12 / 100;

      while (balance > 0 && months < input.remainingYears * 12) {
        const interest = balance * monthlyRate;
        const principal = extraEmi - interest;

        if (principal <= 0) break;

        balance -= principal;
        totalPaid += extraEmi;
        months += 1;
      }

      const normalTotal = normalEmi * input.remainingYears * 12;
      const savedInterest = Math.max(normalTotal - totalPaid, 0);
      const yearsSaved = input.remainingYears - months / 12;

      return {
        headline: `You may save around ${formatINR(savedInterest)}`,
        verdict: `Estimated tenure reduction is around ${yearsSaved.toFixed(
          1
        )} years.`,
        items: [
          { label: "Current EMI", value: formatINR(normalEmi) },
          { label: "Extra Monthly Payment", value: formatINR(input.extraMonthly) },
          { label: "Interest Saved", value: formatINR(savedInterest) },
          { label: "Years Saved", value: `${yearsSaved.toFixed(1)} years` },
        ],
        shareSummary: `Loan prepayment result: I may save around ${formatINR(
          savedInterest
        )}.`,
      };
    }

    default:
      return {
        headline: "Result not available",
        verdict: "This tool is not configured yet.",
        items: [],
        shareSummary: "Result not available.",
      };
  }
}