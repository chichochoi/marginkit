export const meta = {
  slug: "consulting-retainer-margin-scope-calculator",
  category: "freelance",
  shortTitle: "Consulting Retainer Margin",
  title: "Consulting Retainer Margin & Hourly Rate Calculator",
  metaDescription:
    "Calculate consulting or agency retainer gross margin, effective hourly rate, and scope creep impact after contractor, software, and tax overhead.",
  heroSubtitle:
    "Track true effective hourly yield and net profit margin on monthly retainers after labor, tools, payment fees, and scope creep.",
  badge: "2026 US Rates",
  updatedAt: "2026-12-27",
  queuedOrder: 35,
  inputs: [
    {
      id: "retainerFee",
      label: "Monthly Retainer Fee",
      type: "number",
      defaultValue: 5000,
      min: 0,
      step: 50,
      prefix: "$",
      help: "Recurring monthly invoice amount billed to the client."
    },
    {
      id: "contractedHours",
      label: "Contracted Monthly Hours",
      type: "number",
      defaultValue: 30,
      min: 0.5,
      step: 0.5,
      suffix: "hrs",
      help: "Scoped delivery hours agreed upon in the statement of work."
    },
    {
      id: "actualHours",
      label: "Actual Hours Worked",
      type: "number",
      defaultValue: 38,
      min: 0.5,
      step: 0.5,
      suffix: "hrs",
      help: "Total monthly hours including meetings, Slack, revisions, and admin."
    },
    {
      id: "contractorCost",
      label: "Subcontractor Labor Cost",
      type: "number",
      defaultValue: 1200,
      min: 0,
      step: 25,
      prefix: "$",
      help: "Monthly 1099 contractor, editor, or junior specialist spend."
    },
    {
      id: "softwareOverhead",
      label: "Software & Direct Overhead",
      type: "number",
      defaultValue: 250,
      min: 0,
      step: 10,
      prefix: "$",
      help: "Allocated SaaS seats, ad tools, or client-specific expenses."
    },
    {
      id: "paymentMethod",
      label: "Client Payment Method",
      type: "select",
      defaultValue: "ach",
      options: [
        { value: "ach", label: "Stripe / QB ACH (0.8%, capped at $5)" },
        { value: "card", label: "Credit Card (2.9% + $0.30)" },
        { value: "none", label: "Wire / Zelle / Check ($0 fee)" }
      ],
      help: "2026 standard US B2B invoice processing schedules."
    },
    {
      id: "targetHourlyRate",
      label: "Target Effective Hourly Rate",
      type: "number",
      defaultValue: 150,
      min: 0,
      step: 5,
      prefix: "$",
      help: "Minimum hourly yield needed to justify capacity."
    },
    {
      id: "taxReservePct",
      label: "1099 Tax Set-Aside",
      type: "select",
      defaultValue: "0",
      options: [
        { value: "0", label: "Pre-Tax Delivery Margin (0%)" },
        { value: "25", label: "Conservative 1099 Reserve (25%)" },
        { value: "30", label: "High-Bracket + SE Reserve (30%)" }
      ],
      help: "Optional quarterly reserve for US self-employment and income taxes."
    }
  ],
  howItWorks: {
    summary:
      "Deducts subcontractor labor, allocated software overhead, payment processing fees, and optional 1099 tax reserves from the monthly retainer, then divides remaining profit by actual hours worked to expose scope creep.",
    formulaSteps: [
      "Payment Processing Fee = $0 (Wire/Zelle), min($5, Fee × 0.8%) for ACH, or (Fee × 2.9% + $0.30) for Cards",
      "Operating Profit = Retainer Fee - Subcontractor Labor - Software Overhead - Payment Processing Fee",
      "Net Profit = Operating Profit × (1 - Tax Reserve %)",
      "Effective Hourly Rate = Net Profit ÷ Actual Hours Worked",
      "Scope Creep % = ((Actual Hours - Contracted Hours) ÷ Contracted Hours) × 100"
    ],
    feeTable: {
      headers: ["Cost / Benchmark", "2026 US Typical Range", "Impact on Margin"],
      rows: [
        ["Stripe ACH Direct Debit", "0.8% (max $5.00)", "Saves $140/mo vs card on a $5,000 retainer"],
        ["Credit Card Processing", "2.9% + $0.30", "Costs $145.30/mo on a $5,000 retainer"],
        ["Healthy Agency Delivery Margin", "55% – 75%", "Leaves room for sales, non-billable admin, and profit"],
        ["Scope Creep Warning Zone", "> 15% over SOW", "Erodes effective hourly yield even on high-ticket retainers"]
      ]
    }
  },
  tips: [
    {
      title: "Switch $2,500+ retainers from cards to ACH",
      detail:
        "Charging a $5,000 monthly retainer via Stripe ACH caps the fee at $5 instead of $145.30 on a credit card—saving $1,683.60 per year per client."
    },
    {
      title: "Track internal meeting and Slack hours",
      detail:
        "Scope creep rarely comes from major deliverables; it hides in unbilled weekly check-ins, Slack threads, and extra revision rounds."
    },
    {
      title: "Benchmark against a 60% delivery margin",
      detail:
        "Solo consultants typically target 75%+ gross margin, while multi-person agencies aim for 55%–65% after subcontractor labor so overhead stays covered."
    },
    {
      title: "Use rollover caps in retainer contracts",
      detail:
        "Cap unused hours from carrying forward and add an automatic overage rate (e.g., 1.25× blended rate) when actual hours exceed SOW limits."
    }
  ],
  faqs: [
    {
      q: "What is a good gross margin on a consulting retainer?",
      a: "Solo consultants with minimal subcontractor spend typically see 75% to 90% gross delivery margin. Boutique agencies using 1099 contractors usually target 55% to 65% gross margin to cover sales, admin, and bench capacity."
    },
    {
      q: "How does scope creep affect my effective hourly rate?",
      a: "If you charge $5,000 for 30 hours ($166.67 gross/hr) but actually spend 45 hours after revisions and meetings, your gross yield drops 33% to $111.11/hr before costs even come out."
    },
    {
      q: "Should I include non-billable admin time in actual hours?",
      a: "Yes. Include client onboarding, weekly status calls, project management, and invoicing time so your effective hourly rate reflects true capacity consumed by that account."
    },
    {
      q: "Why does ACH vs credit card matter for B2B retainers?",
      a: "Card networks charge roughly 2.9% + $0.30 per invoice, which scales linearly with retainer size. Standard ACH transfers via Stripe or QuickBooks cap fees or stay around 0.8%–1.0%, preserving thousands in annual profit."
    }
  ],
  testCases: [
    {
      name: "Default $5k retainer with 26.7% scope creep on ACH",
      inputs: {
        retainerFee: 5000,
        contractedHours: 30,
        actualHours: 38,
        contractorCost: 1200,
        softwareOverhead: 250,
        paymentMethod: "ach",
        targetHourlyRate: 150,
        taxReservePct: "0"
      },
      expected: { kpiId: "effectiveHourly", approx: 93.29, tolerance: 0.05 }
    },
    {
      name: "$6k card-billed retainer on-scope (30 hrs)",
      inputs: {
        retainerFee: 6000,
        contractedHours: 30,
        actualHours: 30,
        contractorCost: 1500,
        softwareOverhead: 200,
        paymentMethod: "card",
        targetHourlyRate: 130,
        taxReservePct: "0"
      },
      expected: { kpiId: "effectiveHourly", approx: 137.52, tolerance: 0.05 }
    }
  ]
};

export function compute(values) {
  const retainerFee = Math.max(0, Number(values.retainerFee) || 0);
  const contractedHours = Math.max(0.5, Number(values.contractedHours) || 1);
  const actualHours = Math.max(0.5, Number(values.actualHours) || 1);
  const contractorCost = Math.max(0, Number(values.contractorCost) || 0);
  const softwareOverhead = Math.max(0, Number(values.softwareOverhead) || 0);
  const targetHourlyRate = Math.max(0, Number(values.targetHourlyRate) || 0);
  const paymentMethod = String(values.paymentMethod || "ach");
  const taxReservePct = Math.max(0, Math.min(60, Number(values.taxReservePct) || 0));

  let processingFee = 0;
  if (retainerFee > 0) {
    if (paymentMethod === "card") {
      processingFee = retainerFee * 0.029 + 0.30;
    } else if (paymentMethod === "ach") {
      processingFee = Math.min(5, retainerFee * 0.008);
    }
  }

  const operatingProfit = retainerFee - contractorCost - softwareOverhead - processingFee;
  const taxReserve = operatingProfit > 0 ? operatingProfit * (taxReservePct / 100) : 0;
  const netProfit = operatingProfit - taxReserve;
  const effectiveHourly = netProfit / actualHours;
  const grossMargin = retainerFee > 0 ? (netProfit / retainerFee) * 100 : 0;
  const scopeCreepPct = ((actualHours - contractedHours) / contractedHours) * 100;

  const taxFactor = taxReservePct < 100 ? 1 - taxReservePct / 100 : 1;
  const requiredOperating = (targetHourlyRate * actualHours) / taxFactor;
  const estCardOrAchRate =
    paymentMethod === "card" ? 0.029 : paymentMethod === "ach" ? 0 : 0;
  let recommendedRetainer =
    requiredOperating + contractorCost + softwareOverhead + processingFee;
  if (paymentMethod === "card" && estCardOrAchRate < 1) {
    recommendedRetainer =
      (requiredOperating + contractorCost + softwareOverhead + 0.30) /
      (1 - 0.029);
  }

  const denom = retainerFee > 0 ? retainerFee : 1;

  const tone =
    effectiveHourly >= targetHourlyRate && grossMargin >= 50
      ? "good"
      : effectiveHourly > 0 && grossMargin >= 25
        ? "warn"
        : "bad";

  const title =
    tone === "good"
      ? "Healthy retainer yield"
      : tone === "warn"
        ? "Below target hourly yield"
        : "Unprofitable retainer scope";

  const detail =
    "Effective yield is $" +
    effectiveHourly.toFixed(2) +
    "/hr vs your $" +
    targetHourlyRate.toFixed(0) +
    "/hr target (" +
    (scopeCreepPct > 0
      ? "+" + scopeCreepPct.toFixed(1) + "% hours over scope"
      : scopeCreepPct.toFixed(1) + "% hours variance") +
    ").";

  return {
    kpis: [
      {
        id: "effectiveHourly",
        label: "Effective Hourly Rate",
        value: effectiveHourly,
        format: "currency",
        highlight: true
      },
      {
        id: "netProfit",
        label: "Net Monthly Profit",
        value: netProfit,
        format: "currency"
      },
      {
        id: "grossMargin",
        label: "Retainer Margin",
        value: grossMargin,
        format: "percent"
      },
      {
        id: "scopeCreepPct",
        label: "Scope Creep",
        value: scopeCreepPct,
        format: "percent"
      },
      {
        id: "recommendedRetainer",
        label: "Target Retainer Fee",
        value: recommendedRetainer,
        format: "currency"
      }
    ],
    breakdown: [
      {
        label: "Net Retainer Profit",
        amount: Math.max(0, netProfit),
        share: Math.max(0, (netProfit / denom) * 100),
        colorKey: "net"
      },
      {
        label: "Subcontractor Labor",
        amount: contractorCost,
        share: (contractorCost / denom) * 100,
        colorKey: "cost"
      },
      {
        label: "Software & Overhead",
        amount: softwareOverhead,
        share: (softwareOverhead / denom) * 100,
        colorKey: "fee"
      },
      {
        label: "Payment Processing",
        amount: processingFee,
        share: (processingFee / denom) * 100,
        colorKey: "processing"
      },
      {
        label: "1099 Tax Reserve",
        amount: taxReserve,
        share: (taxReserve / denom) * 100,
        colorKey: "tax"
      }
    ],
    verdict: { tone, title, detail }
  };
}
