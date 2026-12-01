export const meta = {
  slug: "texas-no-income-tax-freelancer-calculator",
  category: "tax",
  shortTitle: "Texas 1099 Freelancer Tax",
  title: "Texas 1099 Freelancer Tax & Take-Home Calculator (2026)",
  metaDescription:
    "Calculate 2026 Texas 1099 freelancer taxes, 0% state income tax savings, 15.3% SE tax, 20% QBI deduction, quarterly 1040-ES payments, and net take-home pay.",
  heroSubtitle:
    "Estimate your 2026 Texas self-employment tax, federal income tax with 20% QBI deduction, quarterly Form 1040-ES vouchers, and net take-home pay.",
  badge: "2026 US Rates",
  updatedAt: "2026-12-01",
  queuedOrder: 12,
  inputs: [
    {
      id: "grossRevenue",
      label: "Annual 1099 Gross Revenue",
      type: "number",
      defaultValue: 120000,
      min: 0,
      step: 500,
      prefix: "$",
      help: "Total annual freelance, contractor, or sole proprietor gross receipts."
    },
    {
      id: "businessExpenses",
      label: "Deductible Business Expenses",
      type: "number",
      defaultValue: 15000,
      min: 0,
      step: 250,
      prefix: "$",
      help: "Schedule C deductions such as software, equipment, mileage, and home office."
    },
    {
      id: "filingStatus",
      label: "Federal Filing Status",
      type: "select",
      defaultValue: "single",
      options: [
        { value: "single", label: "Single ($16,100 std. deduction)" },
        { value: "mfj", label: "Married Filing Jointly ($32,200 std. deduction)" },
        { value: "hoh", label: "Head of Household ($24,150 std. deduction)" }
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
      help: "Pre-tax retirement contribution; lowers federal income tax but not SE tax."
    },
    {
      id: "otherW2Income",
      label: "Other W-2 Wages (Optional)",
      type: "number",
      defaultValue: 0,
      min: 0,
      step: 500,
      prefix: "$",
      help: "Used to coordinate the $184,500 Social Security wage cap and marginal bracket."
    },
    {
      id: "applyQbi",
      label: "Claim 20% QBI Deduction (Section 199A)",
      type: "checkbox",
      defaultValue: true,
      help: "Permanent 20% Qualified Business Income deduction for eligible pass-throughs."
    }
  ],
  howItWorks: {
    summary:
      "Applies Texas's 0% personal income tax rate, computes 2026 federal self-employment tax on 92.35% of Schedule C net profit, subtracts half of SE tax, standard deduction, and the 20% QBI deduction, then divides total federal tax into four Form 1040-ES quarterly vouchers.",
    formulaSteps: [
      "Net Schedule C Profit = Gross 1099 Revenue - Deductible Business Expenses",
      "Self-Employment Tax = 12.4% Social Security (up to $184,500 combined wage base) + 2.9% Medicare on (Net Profit × 0.9235), plus 0.9% Additional Medicare over $200k/$250k",
      "Texas State Income Tax = $0 (0% personal income tax; Texas Franchise Tax also $0 under $2,650,000 revenue)",
      "Federal Taxable Income = AGI (Net Profit - 50% SE Tax - Solo 401(k)/SEP) - 2026 Standard Deduction - 20% QBI Deduction",
      "Quarterly IRS Form 1040-ES Voucher = (Self-Employment Tax + Federal Income Tax) ÷ 4"
    ],
    feeTable: {
      headers: ["Tax Component", "2026 Rate / Limit", "Notes"],
      rows: [
        ["Texas Personal Income Tax", "0.0%", "Constitutional ban on personal state income tax"],
        ["Texas Franchise Tax", "0.0% under $2.65M", "2026 no-tax-due threshold is $2,650,000"],
        ["Social Security (SE Tax)", "12.4% up to $184,500", "Applies to 92.35% of Schedule C net profit"],
        ["Medicare (SE Tax)", "2.9% (+0.9% high income)", "0.9% surtax above $200k Single / $250k MFJ"],
        ["2026 Standard Deduction", "$16,100 / $32,200 / $24,150", "Single / Married Filing Jointly / Head of Household"],
        ["QBI Deduction (Sec. 199A)", "Up to 20% of QBI", "Permanent in 2026; capped at 20% of taxable income"]
      ]
    }
  },
  tips: [
    {
      title: "Separate Form 1040-ES dates on your calendar",
      detail:
        "IRS quarterly estimated tax due dates are April 15, June 15, September 15, and January 15 of the following year (not evenly spaced 3-month quarters)."
    },
    {
      title: "Track Texas Franchise Tax filing rules for LLCs",
      detail:
        "Texas LLCs under $2,650,000 owe $0 franchise tax in 2026 and no longer file the No Tax Due Report, but still must file an annual Public Information Report."
    },
    {
      title: "Use Solo 401(k) contributions to cut marginal brackets",
      detail:
        "Pre-tax Solo 401(k) or SEP-IRA contributions reduce your federal income tax bracket dollar-for-dollar, though they do not reduce your 15.3% SE tax."
    },
    {
      title: "Evaluate an S-Corp election above ~$85k net profit",
      detail:
        "Because Texas charges 0% personal state tax, saving 15.3% SE tax on distributions via an S-Corp becomes attractive once net profit exceeds a reasonable salary plus payroll costs."
    }
  ],
  faqs: [
    {
      q: "Do 1099 freelancers pay state income tax in Texas?",
      a: "No. Texas has a 0% state personal income tax, so sole proprietors, 1099 contractors, and pass-through LLC owners pay $0 in state income tax on freelance earnings."
    },
    {
      q: "Do Texas single-member LLCs owe Texas Franchise Tax?",
      a: "For report year 2026, entities with annualized total revenue at or below $2,650,000 owe $0 in Texas Franchise Tax, though an annual Public Information Report is still required."
    },
    {
      q: "How does the 20% QBI deduction work for Texas freelancers in 2026?",
      a: "The Section 199A 20% Qualified Business Income deduction was made permanent for 2026. Eligible freelancers deduct up to 20% of QBI (capped at 20% of taxable income before QBI), subject to SSTB phase-outs starting around $203k Single / $406k MFJ."
    },
    {
      q: "How much should I set aside for IRS Form 1040-ES in Texas?",
      a: "With 0% state income tax, most Texas freelancers set aside 22% to 30% of net profit into a separate tax savings account to cover the 15.3% SE tax and federal income tax."
    }
  ],
  testCases: [
    {
      name: "Texas Single freelancer $120k gross / $15k expenses",
      inputs: {
        grossRevenue: 120000,
        businessExpenses: 15000,
        filingStatus: "single",
        retirementContrib: 0,
        otherW2Income: 0,
        applyQbi: true
      },
      expected: { kpiId: "netTakeHome", approx: 81111.14, tolerance: 1.0 }
    },
    {
      name: "Texas MFJ freelancer $220k gross with $50k W-2 & $20k Solo 401k",
      inputs: {
        grossRevenue: 220000,
        businessExpenses: 20000,
        filingStatus: "mfj",
        retirementContrib: 20000,
        otherW2Income: 50000,
        applyQbi: true
      },
      expected: { kpiId: "quarterlyVoucher", approx: 10833.82, tolerance: 1.0 }
    }
  ]
};

export function compute(values) {
  const grossRevenue = Math.max(0, Number(values.grossRevenue) || 0);
  const businessExpenses = Math.max(0, Number(values.businessExpenses) || 0);
  const filingStatus =
    values.filingStatus === "mfj" || values.filingStatus === "hoh" ? values.filingStatus : "single";
  const retirement = Math.max(0, Number(values.retirementContrib) || 0);
  const otherW2 = Math.max(0, Number(values.otherW2Income) || 0);
  const applyQbi = values.applyQbi !== false;

  const netScheduleC = Math.max(0, grossRevenue - businessExpenses);

  // 2026 Schedule SE calculation (92.35% factor, $184,500 SS wage base)
  const seEarnings = netScheduleC * 0.9235;
  const remainingSsCap = Math.max(0, 184500 - otherW2);
  const ssTax = Math.min(seEarnings, remainingSsCap) * 0.124;
  const medicareTax = seEarnings * 0.029;
  const addMedicareThreshold = filingStatus === "mfj" ? 250000 : 200000;
  const addMedicareFromAll = Math.max(0, otherW2 + seEarnings - addMedicareThreshold) * 0.009;
  const addMedicareFromW2 = Math.max(0, otherW2 - addMedicareThreshold) * 0.009;
  const addMedicareTax = Math.max(0, addMedicareFromAll - addMedicareFromW2);

  const seTax = ssTax + medicareTax + addMedicareTax;
  const deductibleSeHalf = (ssTax + medicareTax) * 0.5;
  const effectiveRetirement = Math.min(retirement, Math.max(0, netScheduleC - deductibleSeHalf));

  // 2026 Standard Deductions & Brackets
  const stdDed = filingStatus === "mfj" ? 32200 : filingStatus === "hoh" ? 24150 : 16100;
  const brackets =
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

  const totalAgi = Math.max(0, otherW2 + netScheduleC - deductibleSeHalf - effectiveRetirement);
  const taxableBeforeQbi = Math.max(0, totalAgi - stdDed);
  const qbiBase = Math.max(0, netScheduleC - deductibleSeHalf - effectiveRetirement);
  const qbiDeduction = applyQbi ? Math.min(0.2 * qbiBase, 0.2 * taxableBeforeQbi) : 0;
  const taxableTotal = Math.max(0, taxableBeforeQbi - qbiDeduction);
  const taxableW2Only = Math.max(0, otherW2 - stdDed);

  const incomesToTax = [taxableTotal, taxableW2Only];
  const computedTaxes = [0, 0];
  for (let idx = 0; idx < 2; idx++) {
    let remaining = incomesToTax[idx];
    let prevCap = 0;
    let taxSum = 0;
    for (let b = 0; b < brackets.length; b++) {
      const cap = brackets[b][0];
      const rate = brackets[b][1];
      if (remaining <= 0) break;
      const span = Math.min(remaining, cap - prevCap);
      taxSum += span * rate;
      remaining -= span;
      prevCap = cap;
    }
    computedTaxes[idx] = taxSum;
  }

  const fedIncomeTax = Math.max(0, computedTaxes[0] - computedTaxes[1]);
  const texasTax = 0;
  const totalTax = seTax + fedIncomeTax + texasTax;
  const quarterlyVoucher = totalTax / 4;
  const netTakeHome = netScheduleC - effectiveRetirement - totalTax;
  const effectiveRate = netScheduleC > 0 ? (totalTax / netScheduleC) * 100 : 0;
  const takeHomePct = grossRevenue > 0 ? (netTakeHome / grossRevenue) * 100 : 0;
  const denom = grossRevenue > 0 ? grossRevenue : 1;

  const breakdown = [
    {
      label: "Net Cash Take-Home",
      amount: Math.max(0, netTakeHome),
      share: Math.max(0, (netTakeHome / denom) * 100),
      colorKey: "net"
    },
    {
      label: "Self-Employment Tax",
      amount: seTax,
      share: (seTax / denom) * 100,
      colorKey: "tax"
    },
    {
      label: "Federal Income Tax",
      amount: fedIncomeTax,
      share: (fedIncomeTax / denom) * 100,
      colorKey: "processing"
    },
    {
      label: "Business Expenses",
      amount: Math.min(grossRevenue, businessExpenses),
      share: (Math.min(grossRevenue, businessExpenses) / denom) * 100,
      colorKey: "cost"
    }
  ];

  if (effectiveRetirement > 0) {
    breakdown.push({
      label: "Solo 401(k) / SEP-IRA",
      amount: effectiveRetirement,
      share: (effectiveRetirement / denom) * 100,
      colorKey: "fee"
    });
  }

  return {
    kpis: [
      {
        id: "netTakeHome",
        label: "Net Cash Take-Home",
        value: netTakeHome,
        format: "currency",
        highlight: true
      },
      {
        id: "quarterlyVoucher",
        label: "Quarterly 1040-ES Voucher",
        value: quarterlyVoucher,
        format: "currency"
      },
      {
        id: "totalTax",
        label: "Total Federal Tax",
        value: totalTax,
        format: "currency"
      },
      {
        id: "effectiveRate",
        label: "Effective Tax Rate",
        value: effectiveRate,
        format: "percent"
      },
      {
        id: "qbiDeduction",
        label: "20% QBI Deduction",
        value: qbiDeduction,
        format: "currency"
      },
      {
        id: "texasTax",
        label: "Texas State Income Tax",
        value: texasTax,
        format: "currency"
      }
    ],
    breakdown,
    verdict: {
      tone: netTakeHome > 0 && effectiveRate <= 28 ? "good" : netTakeHome > 0 ? "warn" : "bad",
      title:
        netTakeHome <= 0
          ? "Expenses & retirement exceed gross profit"
          : effectiveRate <= 28
            ? "Texas 0% state tax keeps effective rate competitive"
            : "Higher federal bracket — consider retirement or S-Corp review",
      detail:
        "You owe $0 in Texas personal income tax, keep " +
        takeHomePct.toFixed(1) +
        "% of gross revenue as cash take-home, and should reserve $" +
        quarterlyVoucher.toFixed(0) +
        " per quarter for IRS Form 1040-ES."
    }
  };
}
