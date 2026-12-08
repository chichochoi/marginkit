export const meta = {
  slug: "california-ab5-1099-vs-w2-cost-calculator",
  category: "tax",
  shortTitle: "California 1099 vs W-2 Tax",
  title: "California 1099 vs. W-2 Take-Home Tax Calculator (2026)",
  metaDescription:
    "Compare California 1099 contractor vs. W-2 employee take-home pay with 2026 federal brackets, SE tax, QBI, CA progressive brackets, SDI, and $800 LLC tax.",
  heroSubtitle:
    "Estimate true California after-tax take-home pay for 1099 independent contractors versus W-2 employees using 2026 IRS and FTB schedules.",
  badge: "2026 US & CA Rates",
  updatedAt: "2026-12-08",
  queuedOrder: 11,
  inputs: [
    {
      id: "grossIncome",
      label: "Annual Gross Pay / Billing",
      type: "number",
      defaultValue: 120000,
      min: 0,
      step: 1000,
      prefix: "$",
      help: "Annual 1099 gross revenue compared against an identical W-2 base salary."
    },
    {
      id: "businessExpenses",
      label: "1099 Business Expenses",
      type: "number",
      defaultValue: 10000,
      min: 0,
      step: 250,
      prefix: "$",
      help: "Deductible Schedule C expenses (software, gear, mileage) subtracted only from 1099 income."
    },
    {
      id: "filingStatus",
      label: "Filing Status",
      type: "select",
      defaultValue: "single",
      options: [
        { value: "single", label: "Single" },
        { value: "mfj", label: "Married Filing Jointly" },
        { value: "hoh", label: "Head of Household" }
      ],
      help: "Applies 2026 federal and California standard deductions, tax brackets, and exemption credits."
    },
    {
      id: "includeLlc800",
      label: "Include CA LLC $800 Franchise Tax",
      type: "checkbox",
      defaultValue: true,
      help: "Adds California's mandatory $800 annual LLC minimum tax (first-year exemption has expired)."
    },
    {
      id: "applyQbi",
      label: "Apply 20% Federal QBI Deduction",
      type: "checkbox",
      defaultValue: true,
      help: "Applies the 2026 federal Section 199A 20% QBI deduction (California does not conform to QBI)."
    }
  ],
  howItWorks: {
    summary:
      "Models 2026 IRS self-employment tax, federal income brackets with Section 199A QBI, and California FTB progressive brackets, personal exemption credit, 1.3% W-2 SDI, and the $800 LLC minimum tax.",
    formulaSteps: [
      "1099 Net Profit = Gross Billing − Business Expenses; Federal SE Tax = 12.4% Social Security (up to $184,500 on 92.35% of profit) + 2.9% Medicare + 0.9% Additional Medicare above threshold.",
      "Federal Taxable Income (1099) = Net Profit − 50% SE Tax − 2026 Federal Standard Deduction ($16,100 Single / $32,200 MFJ / $24,150 HoH) − Federal QBI Deduction (up to 20%, phased out above $201,750 Single or $403,500 MFJ).",
      "California Taxable Income (1099) = Net Profit − 50% SE Tax − 2026 CA Standard Deduction ($5,900 Single / $11,800 MFJ & HoH), with no QBI deduction, taxed at 1%–13.3% minus the 2026 CA exemption credit ($158 Single/HoH, $316 MFJ) plus optional $800 LLC tax.",
      "W-2 Take-Home = Gross Salary − Employee FICA (6.2% up to $184,500 + 1.45% Medicare) − 1.3% uncapped CA SDI − Federal Income Tax − California Income Tax."
    ],
    feeTable: {
      headers: ["2026 Tax Component", "1099 Contractor", "W-2 Employee"],
      rows: [
        ["Social Security + Medicare", "15.3% on 92.35% net ($184,500 SS cap)", "7.65% employee share ($184,500 SS cap)"],
        ["CA SDI Payroll Tax", "Not applicable (0%)", "1.3% on all gross wages (uncapped)"],
        ["Federal Standard Deduction", "$16,100 Single / $32,200 MFJ", "$16,100 Single / $32,200 MFJ"],
        ["20% Federal QBI (Sec. 199A)", "Eligible (federal only; not CA)", "Not eligible"],
        ["CA Standard Deduction / Credit", "$5,900 / $158 credit (Single)", "$5,900 / $158 credit (Single)"],
        ["CA LLC Minimum Franchise Tax", "$800/yr if organized as CA LLC", "Not applicable"]
      ]
    }
  },
  tips: [
    {
      title: "Bill at least 25%–35% above W-2 rate",
      detail:
        "Between the extra 7.65% employer-side FICA, business expenses, $800 CA LLC tax, and zero paid benefits, 1099 contractors need a higher gross rate to match W-2 take-home."
    },
    {
      title: "Remember California rejects QBI",
      detail:
        "Even though the 20% Section 199A QBI deduction is permanent on your 2026 federal return, California Form 540 requires adding it back on Schedule CA."
    },
    {
      title: "Factor in CA's uncapped 1.3% SDI on W-2",
      detail:
        "California raised employee SDI to 1.3% in 2026 with no wage ceiling, costing $1,560 on a $120,000 W-2 salary or $3,900 at $300,000."
    },
    {
      title: "Verify AB5 classification & LLC gross fees",
      detail:
        "California's AB5 ABC test restricts 1099 status unless your work passes all three prongs or a B2B exemption, and CA LLCs over $250,000 gross income owe an extra $900–$11,790 fee."
    }
  ],
  faqs: [
    {
      q: "Why does California still charge the $800 LLC minimum tax in 2026?",
      a: "The temporary first-year $800 franchise tax waiver under AB 85 expired after 2023. In 2026, every California LLC (and foreign LLC doing business in CA) owes the $800 annual minimum tax starting in year one."
    },
    {
      q: "Does California allow the 20% QBI deduction for 1099 freelancers?",
      a: "No. California does not conform to IRC Section 199A. While you can deduct up to 20% of qualified business income on your federal return, you must add it back when computing California taxable income."
    },
    {
      q: "Are 1099 contractors subject to California's 1.3% SDI tax?",
      a: "Mandatory 1.3% CA SDI withholding applies to W-2 employees (with no wage cap in 2026). Independent contractors do not pay mandatory SDI unless they opt into California Elective Coverage."
    },
    {
      q: "How does California's 50% self-employment tax deduction work?",
      a: "California conforms to the federal above-the-line deduction for half of your self-employment tax, so your Schedule C net profit is reduced by 50% of SE tax on both federal Form 1040 and California Form 540."
    }
  ],
  testCases: [
    {
      name: "$120k Single CA contractor vs W-2 with LLC tax",
      inputs: {
        grossIncome: 120000,
        businessExpenses: 10000,
        filingStatus: "single",
        includeLlc800: true,
        applyQbi: true
      },
      expected: { kpiId: "takeHome1099", approx: 78668.7, tolerance: 2.0 }
    },
    {
      name: "$220k MFJ sole proprietor above SS cap",
      inputs: {
        grossIncome: 220000,
        businessExpenses: 15000,
        filingStatus: "mfj",
        includeLlc800: false,
        applyQbi: true
      },
      expected: { kpiId: "takeHome1099", approx: 150323.76, tolerance: 2.0 }
    }
  ]
};

export function compute(values) {
  const gross = Math.max(0, Number(values.grossIncome) || 0);
  const rawExpenses = Math.max(0, Number(values.businessExpenses) || 0);
  const expenses = Math.min(gross, rawExpenses);
  const status = String(values.filingStatus || "single");
  const includeLlc800 = Boolean(values.includeLlc800);
  const applyQbi = Boolean(values.applyQbi);

  const SS_WAGE_BASE = 184500;
  const addMedThresh = status === "mfj" ? 250000 : 200000;
  const fedStdDed = status === "mfj" ? 32200 : status === "hoh" ? 24150 : 16100;
  const caStdDed = status === "single" ? 5900 : 11800;
  const caExemptionCredit = status === "mfj" ? 316 : 158;

  const fedBrackets =
    status === "mfj"
      ? [
          [24800, 0.1],
          [100800, 0.12],
          [211400, 0.22],
          [403550, 0.24],
          [512450, 0.32],
          [768600, 0.35],
          [Infinity, 0.37]
        ]
      : status === "hoh"
        ? [
            [17700, 0.1],
            [67450, 0.12],
            [105700, 0.22],
            [201750, 0.24],
            [256200, 0.32],
            [640600, 0.35],
            [Infinity, 0.37]
          ]
        : [
            [12400, 0.1],
            [50400, 0.12],
            [105700, 0.22],
            [201775, 0.24],
            [256225, 0.32],
            [640600, 0.35],
            [Infinity, 0.37]
          ];

  const caBrackets =
    status === "mfj"
      ? [
          [22912, 0.01],
          [54314, 0.02],
          [85720, 0.04],
          [118996, 0.06],
          [150394, 0.08],
          [768213, 0.093],
          [921854, 0.103],
          [1536426, 0.113],
          [Infinity, 0.123]
        ]
      : status === "hoh"
        ? [
            [22927, 0.01],
            [54316, 0.02],
            [69500, 0.04],
            [85685, 0.06],
            [100866, 0.08],
            [515516, 0.093],
            [618620, 0.103],
            [1031034, 0.113],
            [Infinity, 0.123]
          ]
        : [
            [11456, 0.01],
            [27157, 0.02],
            [42861, 0.04],
            [59498, 0.06],
            [75197, 0.08],
            [384109, 0.093],
            [460927, 0.103],
            [768213, 0.113],
            [Infinity, 0.123]
          ];

  const calcBrackets = function (taxable, brackets) {
    let tax = 0;
    let prev = 0;
    for (let i = 0; i < brackets.length; i++) {
      const cap = brackets[i][0];
      const rate = brackets[i][1];
      if (taxable <= prev) break;
      const slice = Math.min(taxable, cap) - prev;
      tax += slice * rate;
      prev = cap;
    }
    return tax;
  };

  // --- 1099 Contractor Scenario ---
  const netProfit1099 = Math.max(0, gross - expenses);
  const seEarnings = netProfit1099 * 0.9235;
  const seSsTax = Math.min(seEarnings, SS_WAGE_BASE) * 0.124;
  const seMedTax = seEarnings * 0.029;
  const seAddMedTax = Math.max(0, seEarnings - addMedThresh) * 0.009;
  const seTax = seSsTax + seMedTax + seAddMedTax;
  const halfSeDed = (seSsTax + seMedTax) * 0.5;

  const agi1099 = Math.max(0, netProfit1099 - halfSeDed);
  const fedTaxablePreQbi = Math.max(0, agi1099 - fedStdDed);

  let qbiDed = 0;
  if (applyQbi && fedTaxablePreQbi > 0) {
    const qbiThresh = status === "mfj" ? 403500 : 201750;
    const qbiSpan = status === "mfj" ? 150000 : 75000;
    let qbiFactor = 1;
    if (fedTaxablePreQbi > qbiThresh) {
      qbiFactor = Math.max(0, 1 - (fedTaxablePreQbi - qbiThresh) / qbiSpan);
    }
    qbiDed = Math.min(agi1099 * 0.2, fedTaxablePreQbi * 0.2) * qbiFactor;
  }

  const fedTaxable1099 = Math.max(0, fedTaxablePreQbi - qbiDed);
  const fedTax1099 = calcBrackets(fedTaxable1099, fedBrackets);

  const caTaxable1099 = Math.max(0, agi1099 - caStdDed);
  const caMental1099 = Math.max(0, caTaxable1099 - 1000000) * 0.01;
  const caIncomeTax1099 =
    caTaxable1099 > 0
      ? Math.max(0, calcBrackets(caTaxable1099, caBrackets) + caMental1099 - caExemptionCredit)
      : 0;
  const llcTax = includeLlc800 && gross > 0 ? 800 : 0;
  const caTotalTax1099 = caIncomeTax1099 + llcTax;

  const totalTax1099 = seTax + fedTax1099 + caTotalTax1099;
  const takeHome1099 = netProfit1099 - totalTax1099;

  // --- W-2 Employee Scenario ---
  const w2Fica =
    Math.min(gross, SS_WAGE_BASE) * 0.062 +
    gross * 0.0145 +
    Math.max(0, gross - addMedThresh) * 0.009;
  const w2CaSdi = gross * 0.013;
  const fedTaxableW2 = Math.max(0, gross - fedStdDed);
  const fedTaxW2 = calcBrackets(fedTaxableW2, fedBrackets);
  const caTaxableW2 = Math.max(0, gross - caStdDed);
  const caMentalW2 = Math.max(0, caTaxableW2 - 1000000) * 0.01;
  const caTaxW2 =
    caTaxableW2 > 0
      ? Math.max(0, calcBrackets(caTaxableW2, caBrackets) + caMentalW2 - caExemptionCredit)
      : 0;
  const totalTaxW2 = w2Fica + w2CaSdi + fedTaxW2 + caTaxW2;
  const takeHomeW2 = gross - totalTaxW2;

  const takeHomeGap = takeHome1099 - takeHomeW2;
  const effective1099Rate = netProfit1099 > 0 ? (totalTax1099 / netProfit1099) * 100 : 0;
  const denom = gross > 0 ? gross : 1;

  let tone = "warn";
  let title = "1099 trails W-2 at equal gross";
  if (takeHomeGap >= 0) {
    tone = "good";
    title = "1099 matches or beats W-2 take-home";
  } else if (takeHomeGap < -12000) {
    tone = "bad";
    title = "Large 1099 tax & expense gap";
  }

  const detail =
    takeHomeGap >= 0
      ? "Your 1099 net take-home exceeds W-2 by $" +
        takeHomeGap.toFixed(0) +
        " (before employer benefits). Effective 1099 tax rate on net profit is " +
        effective1099Rate.toFixed(1) +
        "%."
      : "At equal $" +
        gross.toFixed(0) +
        " gross pay, 1099 take-home is $" +
        Math.abs(takeHomeGap).toFixed(0) +
        " lower than W-2 (before employer benefits). Effective 1099 tax rate is " +
        effective1099Rate.toFixed(1) +
        "%.";

  return {
    kpis: [
      { id: "takeHome1099", label: "1099 Net Take-Home", value: takeHome1099, format: "currency", highlight: true },
      { id: "takeHomeW2", label: "W-2 Net Take-Home", value: takeHomeW2, format: "currency" },
      { id: "takeHomeGap", label: "1099 vs. W-2 Gap", value: takeHomeGap, format: "currency" },
      { id: "seTax", label: "Federal SE Tax (15.3%)", value: seTax, format: "currency" },
      { id: "caTotalTax", label: "CA State + LLC Tax", value: caTotalTax1099, format: "currency" },
      { id: "effective1099Rate", label: "1099 Effective Tax Rate", value: effective1099Rate, format: "percent" }
    ],
    breakdown: [
      {
        label: "1099 Net Take-Home",
        amount: Math.max(0, takeHome1099),
        share: Math.max(0, (takeHome1099 / denom) * 100),
        colorKey: "net"
      },
      {
        label: "Federal Income + SE Tax",
        amount: seTax + fedTax1099,
        share: ((seTax + fedTax1099) / denom) * 100,
        colorKey: "tax"
      },
      {
        label: "California Tax (+ LLC $800)",
        amount: caTotalTax1099,
        share: (caTotalTax1099 / denom) * 100,
        colorKey: "fee"
      },
      {
        label: "1099 Business Expenses",
        amount: expenses,
        share: (expenses / denom) * 100,
        colorKey: "cost"
      }
    ],
    verdict: { tone, title, detail }
  };
}
