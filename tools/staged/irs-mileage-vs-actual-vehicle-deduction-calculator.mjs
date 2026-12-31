export const meta = {
  slug: "irs-mileage-vs-actual-vehicle-deduction-calculator",
  category: "tax",
  shortTitle: "2026 IRS Mileage vs. Actual Deduction",
  title: "2026 IRS Mileage vs. Actual Vehicle Tax Deduction Calculator",
  metaDescription:
    "Compare 2026 IRS business mileage rates (72.5¢ Jan–Jun, 76¢ Jul–Dec) against actual vehicle expenses and depreciation for your 1099 deduction.",
  heroSubtitle:
    "Determine whether the 2026 split-year IRS standard mileage rate or actual expenses yields a larger Schedule C vehicle write-off.",
  badge: "2026 IRS Rates",
  updatedAt: "2026-12-31",
  queuedOrder: 40,
  inputs: [
    {
      id: "milesH1",
      label: "Business Miles (Jan 1 – Jun 30, 2026)",
      type: "number",
      defaultValue: 4500,
      min: 0,
      step: 50,
      suffix: "mi",
      help: "2026 H1 IRS standard business rate is 72.5 cents per mile."
    },
    {
      id: "milesH2",
      label: "Business Miles (Jul 1 – Dec 31, 2026)",
      type: "number",
      defaultValue: 5000,
      min: 0,
      step: 50,
      suffix: "mi",
      help: "2026 H2 mid-year adjusted IRS business rate is 76.0 cents per mile."
    },
    {
      id: "totalAnnualMiles",
      label: "Total Annual Vehicle Miles",
      type: "number",
      defaultValue: 13500,
      min: 0,
      step: 100,
      suffix: "mi",
      help: "Combined business, commuting, and personal odometer miles for 2026."
    },
    {
      id: "fuelAndCharging",
      label: "Annual Gas / EV Charging",
      type: "number",
      defaultValue: 2400,
      min: 0,
      step: 50,
      prefix: "$"
    },
    {
      id: "insuranceAndReg",
      label: "Insurance, Registration & Taxes",
      type: "number",
      defaultValue: 1950,
      min: 0,
      step: 50,
      prefix: "$"
    },
    {
      id: "repairsAndMaint",
      label: "Repairs, Tires & Maintenance",
      type: "number",
      defaultValue: 1100,
      min: 0,
      step: 50,
      prefix: "$"
    },
    {
      id: "loanInterestOrLease",
      label: "Auto Loan Interest or Lease",
      type: "number",
      defaultValue: 800,
      min: 0,
      step: 50,
      prefix: "$",
      help: "Only the interest portion of an auto loan is deductible (or annual lease payments)."
    },
    {
      id: "annualDepreciation",
      label: "Annual Depreciation (MACRS / Sec. 179)",
      type: "number",
      defaultValue: 2800,
      min: 0,
      step: 100,
      prefix: "$",
      help: "Estimated 2026 depreciation allowance for owned vehicles."
    },
    {
      id: "tollsAndParking",
      label: "Business Tolls & Parking",
      type: "number",
      defaultValue: 320,
      min: 0,
      step: 10,
      prefix: "$",
      help: "Deductible in full under both standard mileage and actual expense methods."
    },
    {
      id: "marginalTaxRate",
      label: "Combined Marginal Tax Rate",
      type: "number",
      defaultValue: 30,
      min: 0,
      max: 60,
      step: 1,
      suffix: "%",
      help: "Combined federal income + 15.3% self-employment + state marginal rate."
    }
  ],
  howItWorks: {
    summary:
      "Applies the 2026 IRS split-year mileage schedule (72.5¢/mi Jan–Jun and 76.0¢/mi Jul–Dec) and compares it side-by-side against your business-use share of actual operating costs and depreciation.",
    formulaSteps: [
      "Standard Mileage Deduction = (H1 Miles × $0.725) + (H2 Miles × $0.760) + Business Tolls & Parking",
      "Business-Use Share = (H1 Miles + H2 Miles) ÷ Total Annual Vehicle Miles",
      "Actual Expense Deduction = (Total Annual Vehicle Costs × Business-Use Share) + Business Tolls & Parking",
      "Estimated Tax Savings = Higher Deduction × Combined Marginal Tax Rate"
    ],
    feeTable: {
      headers: ["2026 Deduction Method", "Rate / Formula", "Key IRS Rule"],
      rows: [
        ["Standard Mileage (Jan–Jun 2026)", "72.5¢ / business mile", "Must elect in year 1 of business use"],
        ["Standard Mileage (Jul–Dec 2026)", "76.0¢ / business mile", "Mid-year IRS rate increase"],
        ["Actual Expenses (Schedule C)", "Biz % × (Ops + Depreciation)", "Locks out future standard mileage if Sec. 179 claimed"],
        ["Business Tolls & Parking", "100% of business trips", "Deductible under both methods (no commuting)"]
      ]
    }
  },
  tips: [
    {
      title: "Log Jan–Jun and Jul–Dec miles separately",
      detail:
        "Because the IRS raised the 2026 business mileage rate mid-year from 72.5¢ to 76.0¢ per mile, your mileage log must separate trips before and after July 1."
    },
    {
      title: "Elect Standard Mileage in Year 1 for flexibility",
      detail:
        "Under IRS Topic 510, choosing Standard Mileage in the first year you place a personal car in service lets you switch to Actual Expenses later; starting with Actual locks you out of Standard Mileage."
    },
    {
      title: "Never forget business tolls and parking",
      detail:
        "Client-visit parking fees and highway tolls are deductible on top of the 72.5¢/76.0¢ standard mileage rate, though daily commuting parking at a regular office does not qualify."
    },
    {
      title: "Watch depreciation recapture on high-cost SUVs",
      detail:
        "Claiming accelerated depreciation or Section 179 on actual expenses boosts Year 1 write-offs but permanently bars switching to standard mileage and triggers recapture if business use drops below 50%."
    }
  ],
  faqs: [
    {
      q: "Why are there two 2026 IRS business mileage rates?",
      a: "The IRS issued a mid-year adjustment raising the 2026 business standard mileage rate from 72.5 cents per mile (Jan 1 – Jun 30) to 76.0 cents per mile (Jul 1 – Dec 31)."
    },
    {
      q: "Can I deduct car payments under the Actual Expense method?",
      a: "If you own the vehicle, you deduct loan interest and MACRS depreciation rather than principal loan payments. If you lease, you deduct the business-use percentage of lease payments."
    },
    {
      q: "Can I switch from Actual Expenses to Standard Mileage next year?",
      a: "Generally no if you used Actual Expenses in the car's first year of business use or ever claimed Section 179 / bonus / MACRS accelerated depreciation on that vehicle."
    },
    {
      q: "Do commuting miles between home and a regular office count?",
      a: "No. Driving from home to a primary workplace is nondeductible personal commuting unless your home office qualifies as your principal place of business under IRS rules."
    }
  ],
  testCases: [
    {
      name: "Default 9,500 business miles (Standard Mileage wins)",
      inputs: {
        milesH1: 4500,
        milesH2: 5000,
        totalAnnualMiles: 13500,
        fuelAndCharging: 2400,
        insuranceAndReg: 1950,
        repairsAndMaint: 1100,
        loanInterestOrLease: 800,
        annualDepreciation: 2800,
        tollsAndParking: 320,
        marginalTaxRate: 30
      },
      expected: { kpiId: "bestDeduction", approx: 7382.5, tolerance: 0.05 }
    },
    {
      name: "High-expense vehicle (Actual Expenses win)",
      inputs: {
        milesH1: 3000,
        milesH2: 3000,
        totalAnnualMiles: 8000,
        fuelAndCharging: 2800,
        insuranceAndReg: 2400,
        repairsAndMaint: 1800,
        loanInterestOrLease: 1200,
        annualDepreciation: 6000,
        tollsAndParking: 200,
        marginalTaxRate: 30
      },
      expected: { kpiId: "bestDeduction", approx: 10850.0, tolerance: 0.05 }
    }
  ]
};

export function compute(values) {
  const milesH1 = Math.max(0, Number(values.milesH1) || 0);
  const milesH2 = Math.max(0, Number(values.milesH2) || 0);
  const totalInputMiles = Math.max(0, Number(values.totalAnnualMiles) || 0);

  const fuel = Math.max(0, Number(values.fuelAndCharging) || 0);
  const insuranceReg = Math.max(0, Number(values.insuranceAndReg) || 0);
  const repairs = Math.max(0, Number(values.repairsAndMaint) || 0);
  const interestLease = Math.max(0, Number(values.loanInterestOrLease) || 0);
  const depreciation = Math.max(0, Number(values.annualDepreciation) || 0);
  const tollsParking = Math.max(0, Number(values.tollsAndParking) || 0);
  const taxRate = Math.min(60, Math.max(0, Number(values.marginalTaxRate) || 0));

  const totalBizMiles = milesH1 + milesH2;
  const effectiveTotalMiles = Math.max(totalInputMiles, totalBizMiles);
  const bizRatio = effectiveTotalMiles > 0 ? totalBizMiles / effectiveTotalMiles : 0;
  const bizUsePct = bizRatio * 100;

  const h1MileageDed = milesH1 * 0.725;
  const h2MileageDed = milesH2 * 0.76;
  const standardDeduction = h1MileageDed + h2MileageDed + tollsParking;

  const bizOperating = (fuel + repairs) * bizRatio;
  const bizFixed = (insuranceReg + interestLease) * bizRatio;
  const bizDepreciation = depreciation * bizRatio;
  const actualDeduction = bizOperating + bizFixed + bizDepreciation + tollsParking;

  const standardWins = standardDeduction >= actualDeduction;
  const bestDeduction = standardWins ? standardDeduction : actualDeduction;
  const advantage = Math.abs(standardDeduction - actualDeduction);
  const estimatedTaxSavings = bestDeduction * (taxRate / 100);

  const denom = bestDeduction > 0 ? bestDeduction : 1;
  const breakdown = standardWins
    ? [
        {
          label: "Jan–Jun Mileage (72.5¢/mi)",
          amount: h1MileageDed,
          share: (h1MileageDed / denom) * 100,
          colorKey: "net"
        },
        {
          label: "Jul–Dec Mileage (76.0¢/mi)",
          amount: h2MileageDed,
          share: (h2MileageDed / denom) * 100,
          colorKey: "tax"
        },
        {
          label: "Business Tolls & Parking",
          amount: tollsParking,
          share: (tollsParking / denom) * 100,
          colorKey: "processing"
        }
      ]
    : [
        {
          label: "Fuel & Repairs (Biz Share)",
          amount: bizOperating,
          share: (bizOperating / denom) * 100,
          colorKey: "cost"
        },
        {
          label: "Insurance, Reg & Loan/Lease",
          amount: bizFixed,
          share: (bizFixed / denom) * 100,
          colorKey: "fee"
        },
        {
          label: "Depreciation (Biz Share)",
          amount: bizDepreciation,
          share: (bizDepreciation / denom) * 100,
          colorKey: "tax"
        },
        {
          label: "Business Tolls & Parking",
          amount: tollsParking,
          share: (tollsParking / denom) * 100,
          colorKey: "processing"
        }
      ];

  let tone = "warn";
  let verdictTitle = "No business mileage or costs entered";
  let verdictDetail = "Enter your 2026 H1/H2 business miles and vehicle expenses to compare deductions.";

  if (bestDeduction > 0) {
    tone = "good";
    verdictTitle = standardWins
      ? "Standard Mileage Rate saves more"
      : "Actual Expense Method saves more";
    verdictDetail =
      (standardWins ? "Standard Mileage ($" : "Actual Expenses ($") +
      bestDeduction.toFixed(2) +
      ") beats the alternative by $" +
      advantage.toFixed(2) +
      " in deductions (~$" +
      (advantage * (taxRate / 100)).toFixed(2) +
      " extra tax savings at " +
      taxRate.toFixed(0) +
      "%).";
  }

  return {
    kpis: [
      { id: "bestDeduction", label: "Higher 2026 Deduction", value: bestDeduction, format: "currency", highlight: true },
      { id: "standardMileageDeduction", label: "Standard Mileage Deduction", value: standardDeduction, format: "currency" },
      { id: "actualExpenseDeduction", label: "Actual Expense Deduction", value: actualDeduction, format: "currency" },
      { id: "estimatedTaxSavings", label: "Estimated Tax Savings", value: estimatedTaxSavings, format: "currency" },
      { id: "businessUsePct", label: "Business-Use Share", value: bizUsePct, format: "percent" }
    ],
    breakdown,
    verdict: {
      tone,
      title: verdictTitle,
      detail: verdictDetail
    }
  };
}
