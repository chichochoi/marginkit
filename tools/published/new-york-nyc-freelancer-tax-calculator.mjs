export const meta = {
  slug: "new-york-nyc-freelancer-tax-calculator",
  category: "tax",
  shortTitle: "NY & NYC 1099 Tax Calculator",
  title: "New York & NYC 1099 Freelancer Tax Calculator (2026)",
  metaDescription:
    "Calculate 2026 federal self-employment, NY State, NYC local income tax, MCTMT, and NYC UBT liability for 1099 freelancers and sole proprietors.",
  heroSubtitle:
    "Estimate 2026 take-home pay and quarterly taxes across Federal, New York State, NYC local brackets, MCTMT, and NYC UBT.",
  badge: "2026 US Rates",
  updatedAt: "2026-12-10",
  queuedOrder: 13,
  inputs: [
    {
      id: "grossRevenue",
      label: "Annual 1099 Gross Income",
      type: "number",
      defaultValue: 120000,
      min: 0,
      step: 500,
      prefix: "$",
      help: "Total annual freelance, consulting, or Schedule C gross receipts before expenses."
    },
    {
      id: "businessExpenses",
      label: "Deductible Business Expenses",
      type: "number",
      defaultValue: 15000,
      min: 0,
      step: 250,
      prefix: "$",
      help: "Ordinary and necessary Schedule C expenses (software, home office, equipment, contractors)."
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
      ]
    },
    {
      id: "residence",
      label: "NY Tax Location",
      type: "select",
      defaultValue: "nyc",
      options: [
        { value: "nyc", label: "NYC Resident (5 Boroughs)" },
        { value: "nys", label: "NY State (Outside NYC / Non-MCTD)" }
      ],
      help: "NYC residents pay NYC local income tax (3.078%–3.876%), 0.60% MCTMT over $50k, and NYC UBT if applicable."
    },
    {
      id: "w2Income",
      label: "Other W-2 Wage Income",
      type: "number",
      defaultValue: 0,
      min: 0,
      step: 500,
      prefix: "$",
      help: "Optional W-2 wages that share the 2026 $184,500 Social Security cap and push income into higher brackets."
    },
    {
      id: "solo401kContrib",
      label: "Solo 401(k) / SEP-IRA Contribution",
      type: "number",
      defaultValue: 0,
      min: 0,
      step: 500,
      prefix: "$",
      help: "Pre-tax retirement contribution reducing federal and NY taxable income (does not reduce SE tax)."
    },
    {
      id: "applyQbi",
      label: "Apply 20% Federal QBI Deduction",
      type: "checkbox",
      defaultValue: true,
      help: "Section 199A 20% deduction on qualified business income (not deductible on NY State or NYC returns)."
    }
  ],
  howItWorks: {
    summary:
      "Models 2026 Federal SE tax (15.3% up to the $184,500 Social Security cap plus 0.9% Additional Medicare over $200k/$250k), Federal income tax with standard deduction and optional 20% QBI deduction, 2026 New York State progressive brackets (3.90%–10.90%), NYC local brackets (3.078%–3.876%), Zone 1 MCTMT (0.60% over $50,000 SE earnings), and the 4% NYC Unincorporated Business Tax (UBT) with its $3,400–$5,400 business credit and Form IT-219 resident credit.",
    formulaSteps: [
      "Net Schedule C Profit = max(0, Gross 1099 Income - Business Expenses)",
      "Federal SE Tax = 12.4% Social Security (on 92.35% of Net Profit up to $184,500 minus W-2) + 2.9% Medicare + 0.9% Additional Medicare over threshold",
      "Federal AGI = Net Profit + W-2 Income - 50% of Base SE Tax - Pre-Tax Retirement; Federal Taxable Income subtracts 2026 Standard Deduction and up to 20% QBI",
      "NY State & NYC Local Income Taxes apply 2026 progressive brackets to NY Taxable Income (Federal AGI without QBI minus NY Standard Deduction: $8,000 Single, $16,050 MFJ, $11,200 HoH)",
      "NYC UBT (4%) = max(0, Net Profit - min($10,000, 20% × Net Profit) - $5,000) × 4%, offset by full credit at ≤$3,400 tax and phased out at $5,400 tax",
      "NYC Resident Form IT-219 credits 100% to 23% of UBT paid (phasing down to 15% over $1M NYC taxable income in 2026), and Zone 1 MCTMT adds 0.60% if SE earnings exceed $50,000"
    ],
    feeTable: {
      headers: ["Tax Layer (2026)", "Rate / Brackets", "Key Threshold / Notes"],
      rows: [
        ["Federal Self-Employment", "15.3% (12.4% SS + 2.9% Med)", "Applied to 92.35% of net profit; SS capped at $184,500"],
        ["Federal Income Tax", "10% – 37%", "2026 Std Deduction: $16,100 Single / $32,200 MFJ / $24,150 HoH"],
        ["NY State Income Tax", "3.90% – 10.90%", "2026 Std Deduction: $8,000 Single / $16,050 MFJ / $11,200 HoH"],
        ["NYC Local Income Tax", "3.078% – 3.876%", "Applies to NYC residents only; Form IT-219 offsets UBT"],
        ["NYC UBT (Form NYC-202)", "4.0% on net UBT income", "File if gross > $95k; $0 tax up to $3,400 liability (~$100k net)"],
        ["NYC MCTMT (Zone 1)", "0.60% flat", "Applies when net SE earnings (92.35% of net) exceed $50,000"]
      ]
    }
  },
  tips: [
    {
      title: "Watch the $95,000 NYC UBT filing cliff",
      detail:
        "Even if the $3,400 business tax credit wipes your NYC UBT bill to $0 (roughly up to $100,000 net profit), you must still file Form NYC-202 if gross receipts exceed $95,000."
    },
    {
      title: "Claim Form IT-219 on your NY return",
      detail:
        "If you owe NYC UBT above the $3,400 credit threshold, NYC residents can recoup 23% to 100% of UBT paid (or 15% over $1.25M taxable income in 2026) via Form IT-219."
    },
    {
      title: "Max out Solo 401(k) before year-end",
      detail:
        "Pre-tax Solo 401(k) or SEP-IRA contributions reduce Federal, NY State, and NYC local income taxes simultaneously, though they do not reduce SE tax or NYC UBT."
    },
    {
      title: "Separate quarterly voucher deadlines",
      detail:
        "Pay IRS (Form 1040-ES), NY State/NYC/MCTMT (Form IT-2105), and NYC UBT (Form NYC-5UBTI) through their respective portals—NYS and NYC UBT are billed separately."
    }
  ],
  faqs: [
    {
      q: "When does a NYC freelancer actually pay the 4% NYC UBT?",
      a: "Sole proprietors and single-member LLCs get a 20% services allowance (up to $10,000) plus a $5,000 exemption. The Business Tax Credit eliminates 100% of UBT up to $3,400 in calculated tax ($85,000 UBT taxable income, or $100,000 net Schedule C profit) and phases out completely at $5,400 in calculated tax ($150,000 net profit)."
    },
    {
      q: "Does New York State allow the 20% Federal QBI deduction?",
      a: "No. New York State and New York City do not conform to the federal Section 199A QBI deduction. Your NY taxable income is computed from Federal AGI without subtracting QBI."
    },
    {
      q: "Who has to pay the 0.60% MCTMT in 2026?",
      a: "Self-employed individuals allocating business activity to NYC (MCTD Zone 1) owe 0.60% on net earnings from self-employment (92.35% of Schedule C net profit) once those net earnings exceed $50,000 for the year."
    },
    {
      q: "If I commute into NYC from outside the five boroughs, do I owe NYC taxes?",
      a: "Non-residents who live outside NYC do not pay the 3.078%–3.876% NYC local income tax, but self-employed commuters who carry on a trade or business inside NYC can still owe NYC UBT and MCTMT on NYC-sourced business income."
    }
  ],
  testCases: [
    {
      name: "NYC Single freelancer at $120k gross / $15k expenses",
      inputs: {
        grossRevenue: 120000,
        businessExpenses: 15000,
        filingStatus: "single",
        residence: "nyc",
        w2Income: 0,
        solo401kContrib: 0,
        applyQbi: true
      },
      expected: { kpiId: "totalTax", approx: 32667.01, tolerance: 5 }
    },
    {
      name: "NYC Single high earner at $220k gross / $20k expenses",
      inputs: {
        grossRevenue: 220000,
        businessExpenses: 20000,
        filingStatus: "single",
        residence: "nyc",
        w2Income: 0,
        solo401kContrib: 20000,
        applyQbi: true
      },
      expected: { kpiId: "nycUbtTax", approx: 7400, tolerance: 1 }
    },
    {
      name: "NY State outside NYC Married Filing Jointly at $90k gross / $10k expenses",
      inputs: {
        grossRevenue: 90000,
        businessExpenses: 10000,
        filingStatus: "mfj",
        residence: "nys",
        w2Income: 0,
        solo401kContrib: 0,
        applyQbi: true
      },
      expected: { kpiId: "totalTax", approx: 17669.47, tolerance: 5 }
    }
  ]
};

export function compute(values) {
  function calcBrackets(taxable, brackets) {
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
  }

  const grossRevenue = Math.max(0, Number(values.grossRevenue) || 0);
  const businessExpenses = Math.max(0, Number(values.businessExpenses) || 0);
  const w2Income = Math.max(0, Number(values.w2Income) || 0);
  const solo401kContrib = Math.max(0, Number(values.solo401kContrib) || 0);
  const filingStatus = values.filingStatus === "mfj" || values.filingStatus === "hoh" ? values.filingStatus : "single";
  const isNyc = values.residence !== "nys";
  const applyQbi = values.applyQbi !== false;

  const netProfit = Math.max(0, grossRevenue - businessExpenses);

  // 1. 2026 Federal Self-Employment Tax
  const seTaxable = netProfit * 0.9235;
  const ssCap = 184500;
  const remSsCap = Math.max(0, ssCap - w2Income);
  const ssTax = Math.min(seTaxable, remSsCap) * 0.124;
  const medicareBase = seTaxable * 0.029;
  const addMedThresh = filingStatus === "mfj" ? 250000 : 200000;
  const remAddMedThresh = Math.max(0, addMedThresh - w2Income);
  const addMedTax = Math.max(0, seTaxable - remAddMedThresh) * 0.009;
  const fedSeTax = ssTax + medicareBase + addMedTax;
  const halfSeDed = 0.5 * (ssTax + medicareBase);

  // 2. 2026 Federal Income Tax
  const fedAgi = Math.max(0, netProfit + w2Income - halfSeDed - solo401kContrib);
  const fedStdDed = filingStatus === "mfj" ? 32200 : filingStatus === "hoh" ? 24150 : 16100;
  const fedTaxablePreQbi = Math.max(0, fedAgi - fedStdDed);
  const qbiBase = Math.max(0, netProfit - halfSeDed - solo401kContrib);
  const qbiDed = applyQbi ? Math.min(qbiBase * 0.2, fedTaxablePreQbi * 0.2) : 0;
  const fedTaxable = Math.max(0, fedTaxablePreQbi - qbiDed);

  const fedBrackets =
    filingStatus === "mfj"
      ? [
          [24800, 0.1],
          [100800, 0.12],
          [211400, 0.22],
          [403550, 0.24],
          [512450, 0.32],
          [768700, 0.35],
          [Infinity, 0.37]
        ]
      : filingStatus === "hoh"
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
  const fedIncomeTax = calcBrackets(fedTaxable, fedBrackets);

  // 3. 2026 NY State Income Tax
  const nyStdDed = filingStatus === "mfj" ? 16050 : filingStatus === "hoh" ? 11200 : 8000;
  const nyTaxable = Math.max(0, fedAgi - nyStdDed);
  const nysBrackets =
    filingStatus === "mfj"
      ? [
          [17150, 0.039],
          [23600, 0.044],
          [27900, 0.0515],
          [161550, 0.054],
          [323200, 0.059],
          [2155350, 0.0685],
          [5000000, 0.0965],
          [25000000, 0.103],
          [Infinity, 0.109]
        ]
      : filingStatus === "hoh"
        ? [
            [12800, 0.039],
            [17650, 0.044],
            [20900, 0.0515],
            [107650, 0.054],
            [269300, 0.059],
            [1616450, 0.0685],
            [5000000, 0.0965],
            [25000000, 0.103],
            [Infinity, 0.109]
          ]
        : [
            [8500, 0.039],
            [11700, 0.044],
            [13900, 0.0515],
            [80650, 0.054],
            [215400, 0.059],
            [1077550, 0.0685],
            [5000000, 0.0965],
            [25000000, 0.103],
            [Infinity, 0.109]
          ];
  const nysTax = calcBrackets(nyTaxable, nysBrackets);

  // 4. NYC Local Income Tax, NYC UBT, Form IT-219 Credit, and MCTMT (Zone 1)
  let nycUbt = 0;
  let nycLocalTax = 0;
  let mctmt = 0;

  if (isNyc) {
    const serviceAllowance = Math.min(10000, netProfit * 0.2);
    const ubtTaxable = Math.max(0, netProfit - serviceAllowance - 5000);
    const rawUbt = ubtTaxable * 0.04;
    let ubtBusinessCredit = 0;
    if (rawUbt <= 3400) {
      ubtBusinessCredit = rawUbt;
    } else if (rawUbt < 5400) {
      ubtBusinessCredit = rawUbt * ((5400 - rawUbt) / 2000);
    }
    nycUbt = Math.max(0, rawUbt - ubtBusinessCredit);

    const nycBrackets =
      filingStatus === "mfj"
        ? [
            [21600, 0.03078],
            [45000, 0.03762],
            [90000, 0.03819],
            [Infinity, 0.03876]
          ]
        : filingStatus === "hoh"
          ? [
              [14400, 0.03078],
              [30000, 0.03762],
              [60000, 0.03819],
              [Infinity, 0.03876]
            ]
          : [
              [12000, 0.03078],
              [25000, 0.03762],
              [50000, 0.03819],
              [Infinity, 0.03876]
            ];
    const nycLocalPreCredit = calcBrackets(nyTaxable, nycBrackets);

    let it219Pct = 0.23;
    if (nyTaxable <= 42000) {
      it219Pct = 1.0;
    } else if (nyTaxable < 142000) {
      it219Pct = 1.0 - 0.77 * ((nyTaxable - 42000) / 100000);
    } else if (nyTaxable >= 1250000) {
      it219Pct = 0.15;
    } else if (nyTaxable > 1000000) {
      it219Pct = 0.23 - 0.08 * ((nyTaxable - 1000000) / 250000);
    }
    const it219Credit = Math.min(nycLocalPreCredit, nycUbt * it219Pct);
    nycLocalTax = Math.max(0, nycLocalPreCredit - it219Credit);

    mctmt = seTaxable > 50000 ? seTaxable * 0.006 : 0;
  }

  const totalFedTax = fedSeTax + fedIncomeTax;
  const totalTax = totalFedTax + nysTax + nycLocalTax + nycUbt + mctmt;
  const totalPreTaxIncome = netProfit + w2Income;
  const takeHome = totalPreTaxIncome - totalTax;
  const effectiveTaxRate = totalPreTaxIncome > 0 ? (totalTax / totalPreTaxIncome) * 100 : 0;
  const quarterlyEstimated = totalTax / 4;

  const effectiveExpenses = Math.min(grossRevenue, businessExpenses);
  const grossDenom = Math.max(1, grossRevenue + w2Income);
  const fedShare = (totalFedTax / grossDenom) * 100;
  const nysShare = ((nysTax + mctmt) / grossDenom) * 100;
  const nycShare = ((nycLocalTax + nycUbt) / grossDenom) * 100;
  const expShare = (effectiveExpenses / grossDenom) * 100;
  const takeHomeShare = Math.max(0, (takeHome / grossDenom) * 100);

  let ubtNote = "Outside NYC: no NYC local income tax or NYC UBT applies.";
  if (isNyc) {
    if (nycUbt > 0) {
      ubtNote =
        "NYC UBT of $" +
        nycUbt.toFixed(0) +
        " applies (Form NYC-202 required; partially offset on Form IT-219).";
    } else if (grossRevenue > 95000) {
      ubtNote =
        "Gross income exceeds $95,000 so Form NYC-202 filing is required, though the $3,400 credit reduces UBT to $0.";
    } else {
      ubtNote = "Below the $95,000 NYC UBT gross filing threshold ($0 UBT due).";
    }
  }

  return {
    kpis: [
      { id: "totalTax", label: "Total Estimated Tax", value: totalTax, format: "currency", highlight: true },
      { id: "afterTaxTakeHome", label: "After-Tax Income", value: takeHome, format: "currency" },
      { id: "effectiveTaxRate", label: "Effective Tax Rate", value: effectiveTaxRate, format: "percent" },
      { id: "quarterlyEstimated", label: "Quarterly Estimated Tax", value: quarterlyEstimated, format: "currency" },
      { id: "nycUbtTax", label: "NYC UBT Liability", value: nycUbt, format: "currency" }
    ],
    breakdown: [
      { label: "After-Tax Income", amount: Math.max(0, takeHome), share: takeHomeShare, colorKey: "net" },
      { label: "Federal Income & SE Tax", amount: totalFedTax, share: fedShare, colorKey: "tax" },
      { label: "NY State Tax & MCTMT", amount: nysTax + mctmt, share: nysShare, colorKey: "tax" },
      { label: "NYC Local & UBT Tax", amount: nycLocalTax + nycUbt, share: nycShare, colorKey: "fee" },
      { label: "Business Expenses", amount: effectiveExpenses, share: expShare, colorKey: "cost" }
    ],
    verdict: {
      tone: effectiveTaxRate <= 28 ? "good" : effectiveTaxRate <= 38 ? "warn" : "bad",
      title:
        "Effective tax rate: " +
        effectiveTaxRate.toFixed(1) +
        "% (" +
        (isNyc ? "NYC + NYS + Federal" : "NYS + Federal") +
        ")",
      detail:
        "Reserve $" +
        quarterlyEstimated.toFixed(0) +
        "/quarter across IRS, NY State, and NYC portals. " +
        ubtNote
    }
  };
}
