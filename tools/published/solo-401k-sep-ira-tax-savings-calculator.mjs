export const meta = {
  slug: "solo-401k-sep-ira-tax-savings-calculator",
  category: "tax",
  shortTitle: "Solo 401(k) vs. SEP-IRA",
  title: "Solo 401(k) vs. SEP-IRA Tax Savings Calculator (2026)",
  metaDescription: "Compare 2026 Solo 401(k) and SEP-IRA contribution limits, catch-up rules, and income tax savings for US 1099 freelancers, sole proprietors, and S-Corp owners.",
  heroSubtitle: "Calculate your maximum 2026 Solo 401(k) and SEP-IRA contributions, SECURE 2.0 catch-up room, and estimated tax savings.",
  badge: "2026 US Rates",
  updatedAt: "2026-12-25",
  queuedOrder: 28,
  inputs: [
    {
      id: "entityType",
      label: "Business Structure",
      type: "select",
      defaultValue: "sole_prop",
      options: [
        { value: "sole_prop", label: "Sole Prop / Single-Member LLC (Schedule C)" },
        { value: "scorp", label: "S-Corp (W-2 Officer Salary)" }
      ],
      help: "Sole proprietors use 20% of net profit minus half of SE tax; S-Corps use 25% of W-2 salary."
    },
    {
      id: "netIncome",
      label: "Net Profit or S-Corp W-2 Salary",
      type: "number",
      defaultValue: 120000,
      min: 0,
      step: 500,
      prefix: "$",
      help: "Enter Schedule C net profit (before SE tax deduction) or S-Corp W-2 Box 1/5 wages."
    },
    {
      id: "ageBracket",
      label: "Age at End of 2026",
      type: "select",
      defaultValue: "under50",
      options: [
        { value: "under50", label: "Under 50 (No catch-up)" },
        { value: "age50to59", label: "Ages 50 to 59 (+$8,000 catch-up)" },
        { value: "age60to63", label: "Ages 60 to 63 (+$11,250 super catch-up)" },
        { value: "age64plus", label: "Age 64+ (+$8,000 catch-up)" }
      ]
    },
    {
      id: "marginalTaxRate",
      label: "Combined Marginal Tax Rate",
      type: "number",
      defaultValue: 24,
      min: 0,
      max: 55,
      step: 0.5,
      suffix: "%",
      help: "Estimated federal + state marginal income tax rate applied to pre-tax contributions."
    },
    {
      id: "other401kDeferral",
      label: "401(k)/403(b) Deferrals Used at W-2 Day Job",
      type: "number",
      defaultValue: 0,
      min: 0,
      step: 100,
      prefix: "$",
      help: "Employee deferrals share one $24,500 limit (+ catch-up) across all employers; employer profit-sharing limits are separate."
    }
  ],
  howItWorks: {
    summary: "Applies 2026 IRS Publication 560 rules: $24,500 employee elective deferral ($8,000 catch-up at 50+, $11,250 super catch-up at 60–63), $72,000 Section 415(c) annual additions cap, and $360,000 compensation cap.",
    formulaSteps: [
      "Sole Prop Adjusted Net Earnings = Schedule C Net Profit − (50% × 2026 Self-Employment Tax using $184,500 SS wage base)",
      "SEP-IRA Max = min($72,000, 20% × min(Adjusted Net Earnings, $360,000)) for Sole Prop, or 25% of W-2 wages for S-Corp",
      "Solo 401(k) Employee Deferral = up to $24,500 (minus other W-2 401(k) deferrals) + applicable 2026 catch-up ($8,000 or $11,250)",
      "Solo 401(k) Employer Profit-Sharing = min(20% Adjusted Net or 25% W-2, $72,000 − Base Deferral, remaining earned income)"
    ],
    feeTable: {
      headers: ["2026 IRS Retirement Parameter", "Limit / Rule", "Applies To"],
      rows: [
        ["Employee Elective Deferral (402(g))", "$24,500", "Solo 401(k) only (shared across all 401(k)s)"],
        ["Section 415(c) Total Additions Cap", "$72,000", "Solo 401(k) (excl. catch-up) & SEP-IRA"],
        ["Standard Catch-Up (Ages 50–59, 64+)", "+$8,000", "Solo 401(k) only (total up to $80,000)"],
        ["SECURE 2.0 Super Catch-Up (Ages 60–63)", "+$11,250", "Solo 401(k) only (total up to $83,250)"],
        ["Employer Profit-Sharing Rate", "20% Net SE / 25% W-2", "Both Solo 401(k) & SEP-IRA (on up to $360,000)"]
      ]
    }
  },
  tips: [
    {
      title: "Solo 401(k) beats SEP-IRA below $360,000 income",
      detail: "Because a Solo 401(k) adds the $24,500 employee elective deferral on top of the 20% employer contribution, freelancers earning $60k–$250k can typically shelter up to $24,500 more than a SEP-IRA."
    },
    {
      title: "Mind the day-job 401(k) deferral cap",
      detail: "If you already contribute $24,500 to an employer 401(k), your Solo 401(k) employee deferral drops to $0—but you can still make the 20% employer profit-sharing contribution on your side income."
    },
    {
      title: "Open your Solo 401(k) before December 31",
      detail: "Under SECURE 2.0, sole proprietors can establish a Solo 401(k) up to the April tax deadline for employee deferrals in year one, though S-Corp owners must adopt the plan by December 31 to make W-2 deferrals."
    },
    {
      title: "Watch the QBI deduction interaction",
      detail: "Pre-tax Solo 401(k) and SEP-IRA contributions reduce your Qualified Business Income (QBI), so every $1 contributed at a 24% bracket saves roughly 19.2 cents in federal tax when the 20% QBI deduction applies."
    }
  ],
  faqs: [
    {
      q: "Why is the employer contribution 20% for a sole proprietor instead of 25%?",
      a: "IRS Publication 560 defines self-employed plan compensation as net earnings after subtracting half of self-employment tax and the employer contribution itself. Solving 25% ÷ 1.25 yields an effective rate of 20% of adjusted net profit."
    },
    {
      q: "Does my Solo 401(k) employee deferral reduce my 20% employer contribution?",
      a: "No. Under IRS Publication 560, employee elective deferrals do not reduce the net earnings base used to calculate the 20% employer profit-sharing contribution, provided total contributions do not exceed 100% of earned income or the $72,000 Section 415(c) cap."
    },
    {
      q: "Who gets the $11,250 super catch-up in 2026?",
      a: "Under SECURE 2.0, individuals who reach ages 60, 61, 62, or 63 by the end of 2026 qualify for an enhanced $11,250 catch-up contribution in a Solo 401(k), compared to $8,000 for ages 50–59 and 64+."
    },
    {
      q: "Can I contribute to a SEP-IRA if I have W-2 employees?",
      a: "Yes, unlike a Solo 401(k) (which is strictly for owner-only businesses with no non-spouse full-time employees), a SEP-IRA allows employees—though you must contribute the same percentage for eligible workers."
    }
  ],
  testCases: [
    {
      name: "Sole Prop $120k net profit under 50 at 24% rate",
      inputs: {
        entityType: "sole_prop",
        netIncome: 120000,
        ageBracket: "under50",
        marginalTaxRate: 24,
        other401kDeferral: 0
      },
      expected: { kpiId: "solo401kMax", approx: 46804.45, tolerance: 1 }
    },
    {
      name: "S-Corp $150k W-2 salary age 60-63 at 32% rate",
      inputs: {
        entityType: "scorp",
        netIncome: 150000,
        ageBracket: "age60to63",
        marginalTaxRate: 32,
        other401kDeferral: 0
      },
      expected: { kpiId: "solo401kMax", approx: 73250, tolerance: 1 }
    }
  ]
};

export function compute(values) {
  const entityType = values.entityType === "scorp" ? "scorp" : "sole_prop";
  const netIncome = Math.max(0, Number(values.netIncome) || 0);
  const ageBracket = String(values.ageBracket || "under50");
  const marginalTaxRate = Math.min(55, Math.max(0, Number(values.marginalTaxRate) || 0)) / 100;
  const other401kDeferral = Math.max(0, Number(values.other401kDeferral) || 0);

  const BASE_DEFERRAL_CAP = 24500;
  const CAP_415C = 72000;
  const COMP_CAP = 360000;
  const SS_WAGE_BASE = 184500;

  let catchUpCap = 0;
  if (ageBracket === "age60to63") {
    catchUpCap = 11250;
  } else if (ageBracket === "age50to59" || ageBracket === "age64plus") {
    catchUpCap = 8000;
  }

  let halfSeTax = 0;
  let adjustedNet = netIncome;
  let employerRate = 0.25;

  if (entityType === "sole_prop") {
    const seTaxable = netIncome * 0.9235;
    const ssTax = Math.min(seTaxable, SS_WAGE_BASE) * 0.124;
    const medTax = seTaxable * 0.029;
    halfSeTax = (ssTax + medTax) * 0.5;
    adjustedNet = Math.max(0, netIncome - halfSeTax);
    employerRate = 0.20;
  }

  const cappedPlanComp = Math.min(adjustedNet, COMP_CAP);
  const sepMax = Math.min(CAP_415C, cappedPlanComp * employerRate);

  const remainingBaseCap = Math.max(0, BASE_DEFERRAL_CAP - other401kDeferral);
  const remainingTotalDeferralCap = Math.max(0, BASE_DEFERRAL_CAP + catchUpCap - other401kDeferral);
  const employeeTotalDeferral = Math.min(remainingTotalDeferralCap, adjustedNet);
  const baseDeferral = Math.min(employeeTotalDeferral, remainingBaseCap);
  const catchUpDeferral = Math.max(0, employeeTotalDeferral - baseDeferral);

  const rawEmployerContrib = cappedPlanComp * employerRate;
  const room415c = Math.max(0, CAP_415C - baseDeferral);
  const roomEarnedIncome = Math.max(0, adjustedNet - employeeTotalDeferral);
  const employerContrib = Math.min(rawEmployerContrib, room415c, roomEarnedIncome);

  const solo401kMax = employeeTotalDeferral + employerContrib;
  const soloAdvantage = Math.max(0, solo401kMax - sepMax);
  const soloTaxSavings = solo401kMax * marginalTaxRate;
  const sepTaxSavings = sepMax * marginalTaxRate;
  const extraTaxSavings = Math.max(0, soloTaxSavings - sepTaxSavings);

  const denom = solo401kMax > 0 ? solo401kMax : 1;
  const netPostTaxCost = Math.max(0, solo401kMax - soloTaxSavings);

  let tone = "good";
  let verdictTitle = "Solo 401(k) unlocks more tax shelter";
  let verdictDetail = "A Solo 401(k) lets you contribute $" + Math.round(soloAdvantage).toLocaleString("en-US") + " more than a SEP-IRA, saving an extra $" + Math.round(extraTaxSavings).toLocaleString("en-US") + " in taxes.";

  if (solo401kMax === 0) {
    tone = "bad";
    verdictTitle = "No eligible earned income";
    verdictDetail = "Positive Schedule C net profit or S-Corp W-2 wages are required to contribute to either plan.";
  } else if (soloAdvantage < 1) {
    tone = "warn";
    verdictTitle = "Both plans reach the same cap";
    verdictDetail = "Because your employee deferral room is already used or income hits the $72,000 cap, a SEP-IRA and Solo 401(k) offer the same $" + Math.round(solo401kMax).toLocaleString("en-US") + " limit.";
  }

  return {
    kpis: [
      { id: "solo401kMax", label: "Solo 401(k) Max Contribution", value: solo401kMax, format: "currency", highlight: true },
      { id: "sepMax", label: "SEP-IRA Max Contribution", value: sepMax, format: "currency" },
      { id: "soloTaxSavings", label: "Solo 401(k) Tax Savings", value: soloTaxSavings, format: "currency" },
      { id: "extraTaxSavings", label: "Extra Savings vs. SEP-IRA", value: extraTaxSavings, format: "currency" }
    ],
    breakdown: [
      { label: "Employee Elective Deferral", amount: baseDeferral, share: (baseDeferral / denom) * 100, colorKey: "net" },
      { label: "Employer Profit-Sharing", amount: employerContrib, share: (employerContrib / denom) * 100, colorKey: "processing" },
      { label: "Catch-Up Contribution", amount: catchUpDeferral, share: (catchUpDeferral / denom) * 100, colorKey: "fee" },
      { label: "Estimated Tax Savings", amount: soloTaxSavings, share: (soloTaxSavings / denom) * 100, colorKey: "tax" },
      { label: "After-Tax Out-of-Pocket Cost", amount: netPostTaxCost, share: (netPostTaxCost / denom) * 100, colorKey: "cost" }
    ],
    verdict: {
      tone: tone,
      title: verdictTitle,
      detail: verdictDetail
    }
  };
}
