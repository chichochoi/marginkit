export const meta = {
  slug: "florida-1099-freelancer-tax-calculator",
  category: "tax",
  shortTitle: "Florida 1099 Tax Calculator",
  title: "Florida 1099 & Self-Employment Tax Calculator (2026)",
  metaDescription: "Estimate 2026 Florida 1099 self-employment tax, federal income tax brackets, 20% QBI deduction, quarterly 1040-ES payments, and net take-home pay with 0% state tax.",
  heroSubtitle: "Calculate your 2026 Florida 1099 taxes, quarterly IRS 1040-ES payments, QBI deduction, and take-home pay with 0% state income tax.",
  badge: "2026 US Rates",
  updatedAt: "2026-12-20",
  queuedOrder: 29,
  inputs: [
    {
      id: "grossRevenue",
      label: "Annual 1099 Gross Revenue",
      type: "number",
      defaultValue: 95000,
      min: 0,
      step: 500,
      prefix: "$"
    },
    {
      id: "businessExpenses",
      label: "Deductible Business Expenses",
      type: "number",
      defaultValue: 12000,
      min: 0,
      step: 250,
      prefix: "$",
      help: "Schedule C write-offs such as software, equipment, mileage, and home office."
    },
    {
      id: "filingStatus",
      label: "Federal Filing Status",
      type: "select",
      defaultValue: "single",
      options: [
        { value: "single", label: "Single" },
        { value: "mfj", label: "Married Filing Jointly" },
        { value: "hoh", label: "Head of Household" }
      ]
    },
    {
      id: "retirementContrib",
      label: "Solo 401(k) / SEP-IRA Contribution",
      type: "number",
      defaultValue: 0,
      min: 0,
      step: 500,
      prefix: "$",
      help: "Pre-tax self-employed retirement deductions lower federal income tax (but not SE tax)."
    },
    {
      id: "w2Wages",
      label: "Other W-2 Wages (Optional)",
      type: "number",
      defaultValue: 0,
      min: 0,
      step: 500,
      prefix: "$",
      help: "Used to apply the $184,500 Social Security wage cap and stack your 1099 income into the proper federal tax bracket."
    },
    {
      id: "applyQbi",
      label: "Apply 20% QBI Deduction (Section 199A)",
      type: "checkbox",
      defaultValue: true,
      help: "Eligible 1099 sole proprietors deduct up to 20% of QBI, phasing out above $201,750 (Single) or $403,500 (MFJ)."
    }
  ],
  howItWorks: {
    summary: "Applies Florida's 0% state personal income tax alongside 2026 IRS Schedule SE (15.3% up to $184,500 SS wage base), 2026 standard deductions ($16,100 Single / $32,200 MFJ / $24,150 HoH), 20% QBI deduction, and 2026 federal tax brackets.",
    formulaSteps: [
      "Net 1099 Profit = Gross Revenue − Business Expenses",
      "Self-Employment Tax = (min(Net Profit × 0.9235, remaining $184,500 SS cap) × 12.4%) + (Net Profit × 0.9235 × 2.9%) + 0.9% Additional Medicare above $200k/$250k",
      "Taxable Income = AGI − 2026 Standard Deduction − Section 199A QBI Deduction (up to 20% of QBI or pre-QBI taxable income)",
      "Florida State Income Tax = $0 (0%); Quarterly 1040-ES = (SE Tax + Incremental Federal Income Tax) ÷ 4"
    ],
    feeTable: {
      headers: ["2026 Tax Component", "Florida 1099 Rate / Threshold", "Notes"],
      rows: [
        ["Florida State Income Tax", "0.0%", "Prohibited by Florida Constitution (no local income tax)"],
        ["Social Security (OASDI)", "12.4% on 92.35% net", "Capped at $184,500 combined 2026 wage base"],
        ["Medicare + Additional", "2.9% + 0.9% surtax", "0.9% surtax applies above $200k Single / $250k MFJ"],
        ["2026 Standard Deduction", "$16,100 / $32,200 / $24,150", "Single / Married Filing Jointly / Head of Household"],
        ["QBI Deduction (Sec. 199A)", "Up to 20% of QBI", "Phases out $201,750–$276,750 Single ($403,500–$553,500 MFJ)"]
      ]
    }
  },
  tips: [
    {
      title: "Florida saves 4% to 13% vs. income-tax states",
      detail: "With 0% Florida personal income tax, a freelancer netting $100,000 keeps thousands more annually than peers in California or New York—though federal 15.3% SE tax still applies from dollar one above $400."
    },
    {
      title: "Check local Business Tax Receipts (BTR)",
      detail: "While Florida levies zero state personal income tax, many Florida counties and municipalities require an annual local Business Tax Receipt (typically $25–$150) for home-based freelancers."
    },
    {
      title: "Pay quarterly 1040-ES on time",
      detail: "If you expect to owe at least $1,000 in federal tax after withholding, submit quarterly estimated payments to IRS Direct Pay by April 15, June 15, September 15, and January 15."
    },
    {
      title: "Evaluate an S-Corp above $80k–$100k net profit",
      detail: "Once net profit passes roughly $85,000, splitting income between reasonable W-2 salary and S-Corp distributions can reduce the 15.3% self-employment tax burden—even after Florida payroll filings."
    }
  ],
  faqs: [
    {
      q: "Does Florida have any state or local income tax for 1099 freelancers?",
      a: "No. Florida has a constitutional ban on personal state income tax (0%), and no Florida city or county levies a local individual income tax on 1099 sole proprietors or single-member LLCs."
    },
    {
      q: "Why do I still owe 15.3% tax if Florida has no income tax?",
      a: "Self-employment tax (12.4% Social Security up to $184,500 in 2026 plus 2.9% Medicare) is a federal payroll tax under IRS Schedule SE, which applies regardless of your state's 0% income tax rate."
    },
    {
      q: "What are the 2026 IRS standard deductions and QBI thresholds?",
      a: "For 2026, the standard deduction is $16,100 (Single), $32,200 (Married Filing Jointly), and $24,150 (Head of Household). The 20% QBI deduction begins phasing out for service businesses at $201,750 taxable income ($403,500 MFJ)."
    },
    {
      q: "Does a Solo 401(k) or SEP-IRA reduce Florida 1099 self-employment tax?",
      a: "No. Pre-tax retirement contributions reduce your federal income tax (Schedule 1 deduction), but Schedule SE self-employment tax is always computed on Schedule C net profit before retirement contributions."
    }
  ],
  testCases: [
    {
      name: "Single Florida freelancer $95k gross $12k expenses",
      inputs: {
        grossRevenue: 95000,
        businessExpenses: 12000,
        filingStatus: "single",
        retirementContrib: 0,
        w2Wages: 0,
        applyQbi: true
      },
      expected: { kpiId: "netTakeHome", approx: 65660.99, tolerance: 2 }
    },
    {
      name: "MFJ Florida consultant $160k gross $20k expenses $15k Solo 401k",
      inputs: {
        grossRevenue: 160000,
        businessExpenses: 20000,
        filingStatus: "mfj",
        retirementContrib: 15000,
        w2Wages: 0,
        applyQbi: true
      },
      expected: { kpiId: "netTakeHome", approx: 112755.34, tolerance: 2 }
    }
  ]
};

export function compute(values) {
  const grossRevenue = Math.max(0, Number(values.grossRevenue) || 0);
  const businessExpenses = Math.max(0, Number(values.businessExpenses) || 0);
  const filingStatus = values.filingStatus === "mfj" ? "mfj" : values.filingStatus === "hoh" ? "hoh" : "single";
  const retirementContrib = Math.max(0, Number(values.retirementContrib) || 0);
  const w2Wages = Math.max(0, Number(values.w2Wages) || 0);
  const applyQbi = Boolean(values.applyQbi);

  const netProfit = Math.max(0, grossRevenue - businessExpenses);
  const seTaxable = netProfit * 0.9235;
  const ssRoom = Math.max(0, 184500 - w2Wages);
  const ssTax = Math.min(seTaxable, ssRoom) * 0.124;
  const medTax = seTaxable * 0.029;
  const addlMedThreshold = filingStatus === "mfj" ? 250000 : 200000;
  const totalMedEarnings = w2Wages + seTaxable;
  const w2AddlMed = Math.max(0, w2Wages - addlMedThreshold) * 0.009;
  const combinedAddlMed = Math.max(0, totalMedEarnings - addlMedThreshold) * 0.009;
  const addlMedTax = Math.max(0, combinedAddlMed - w2AddlMed);

  const seTaxTotal = netProfit >= 400 ? ssTax + medTax + addlMedTax : 0;
  const halfSeDeduction = netProfit >= 400 ? (ssTax + medTax) * 0.5 : 0;

  const stdDeduction = filingStatus === "mfj" ? 32200 : filingStatus === "hoh" ? 24150 : 16100;
  const agi = Math.max(0, w2Wages + netProfit - halfSeDeduction - retirementContrib);
  const taxableBeforeQbi = Math.max(0, agi - stdDeduction);

  let qbiDeduction = 0;
  if (applyQbi && netProfit > 0) {
    const qbiBase = Math.max(0, netProfit - halfSeDeduction - retirementContrib);
    const rawQbi = Math.min(qbiBase * 0.20, taxableBeforeQbi * 0.20);
    const phaseStart = filingStatus === "mfj" ? 403500 : 201750;
    const phaseRange = filingStatus === "mfj" ? 150000 : 75000;
    if (taxableBeforeQbi <= phaseStart) {
      qbiDeduction = rawQbi;
    } else if (taxableBeforeQbi < phaseStart + phaseRange) {
      const ratio = 1 - (taxableBeforeQbi - phaseStart) / phaseRange;
      qbiDeduction = rawQbi * ratio;
    } else {
      qbiDeduction = 0;
    }
  }

  const fedTaxableTotal = Math.max(0, taxableBeforeQbi - qbiDeduction);
  const w2OnlyTaxable = Math.max(0, w2Wages - stdDeduction);

  const brackets =
    filingStatus === "mfj"
      ? [
          [24800, 0.10],
          [100800, 0.12],
          [211400, 0.22],
          [403550, 0.24],
          [512450, 0.32],
          [768700, 0.35],
          [Infinity, 0.37]
        ]
      : filingStatus === "hoh"
        ? [
            [17700, 0.10],
            [67450, 0.12],
            [105700, 0.22],
            [201750, 0.24],
            [256200, 0.32],
            [640600, 0.35],
            [Infinity, 0.37]
          ]
        : [
            [12400, 0.10],
            [50400, 0.12],
            [105700, 0.22],
            [201775, 0.24],
            [256225, 0.32],
            [640600, 0.35],
            [Infinity, 0.37]
          ];

  function calcBracketTax(income) {
    let tax = 0;
    let prev = 0;
    for (let i = 0; i < brackets.length; i += 1) {
      const limit = brackets[i][0];
      const rate = brackets[i][1];
      if (income <= prev) break;
      const slice = Math.min(income, limit) - prev;
      tax += slice * rate;
      prev = limit;
    }
    return tax;
  }

  const totalFedTax = calcBracketTax(fedTaxableTotal);
  const w2FedTax = calcBracketTax(w2OnlyTaxable);
  const fedIncomeTax = Math.max(0, totalFedTax - w2FedTax);

  const flStateTax = 0;
  const total1099Tax = seTaxTotal + fedIncomeTax + flStateTax;
  const quarterlyTax = total1099Tax / 4;
  const netTakeHome = netProfit - total1099Tax;
  const effectiveTaxRate = netProfit > 0 ? (total1099Tax / netProfit) * 100 : 0;

  const denom = grossRevenue > 0 ? grossRevenue : 1;

  let tone = "good";
  let verdictTitle = "0% Florida state income tax advantage";
  let verdictDetail = "Effective federal + SE tax rate is " + effectiveTaxRate.toFixed(1) + "% on net profit. Set aside $" + Math.round(quarterlyTax).toLocaleString("en-US") + " per quarter for IRS 1040-ES.";

  if (netProfit === 0) {
    tone = "warn";
    verdictTitle = "No taxable net profit";
    verdictDetail = "Expenses equal or exceed gross revenue, resulting in $0 estimated 1099 self-employment and income tax.";
  } else if (effectiveTaxRate >= 30) {
    tone = "warn";
    verdictTitle = "High federal tax load — check deductions";
    verdictDetail = "Combined effective tax on 1099 net profit is " + effectiveTaxRate.toFixed(1) + "%. Maximizing a Solo 401(k) or evaluating an S-Corp election may lower tax.";
  }

  return {
    kpis: [
      { id: "netTakeHome", label: "Net Take-Home Pay", value: netTakeHome, format: "currency", highlight: true },
      { id: "total1099Tax", label: "Total Estimated Tax (FL $0)", value: total1099Tax, format: "currency" },
      { id: "quarterlyTax", label: "Quarterly 1040-ES Payment", value: quarterlyTax, format: "currency" },
      { id: "effectiveTaxRate", label: "Effective Tax Rate", value: effectiveTaxRate, format: "percent" }
    ],
    breakdown: [
      { label: "Net Take-Home Pay", amount: Math.max(0, netTakeHome), share: Math.max(0, (netTakeHome / denom) * 100), colorKey: "net" },
      { label: "Federal SE Tax (15.3%)", amount: seTaxTotal, share: (seTaxTotal / denom) * 100, colorKey: "tax" },
      { label: "Federal Income Tax", amount: fedIncomeTax, share: (fedIncomeTax / denom) * 100, colorKey: "fee" },
      { label: "Florida State Tax (0%)", amount: flStateTax, share: 0, colorKey: "processing" },
      { label: "Business Expenses", amount: businessExpenses, share: (businessExpenses / denom) * 100, colorKey: "cost" }
    ],
    verdict: {
      tone: tone,
      title: verdictTitle,
      detail: verdictDetail
    }
  };
}
