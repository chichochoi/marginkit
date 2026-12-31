export const meta = {
  slug: "skool-vs-circle-community-fee-calculator",
  category: "creator",
  shortTitle: "Skool vs. Circle Fee Calculator",
  title: "Skool Hobby vs. Pro vs. Circle Community Fee Calculator",
  metaDescription:
    "Compare Skool Hobby ($9/mo + 10%), Skool Pro ($99/mo + 2.9%/3.9%), and Circle plans plus Stripe fees to maximize paid community profit.",
  heroSubtitle:
    "Find the exact monthly member revenue where Skool Pro or Circle beats Skool Hobby after SaaS and processing fees.",
  badge: "2026 US Rates",
  updatedAt: "2026-12-31",
  queuedOrder: 39,
  inputs: [
    {
      id: "plan",
      label: "Community Platform Tier",
      type: "select",
      defaultValue: "skool_pro",
      options: [
        { value: "skool_hobby", label: "Skool Hobby ($9/mo + 10% + $0.30)" },
        { value: "skool_pro", label: "Skool Pro ($99/mo + 2.9%/3.9% + $0.30)" },
        { value: "circle_pro", label: "Circle Professional ($89/mo + 2% + Stripe)" },
        { value: "circle_business", label: "Circle Business ($199/mo + 1% + Stripe)" }
      ],
      help: "Skool bundles card processing into its transaction fee; Circle adds Stripe 2.9% + $0.30 on top."
    },
    {
      id: "memberCount",
      label: "Paid Members",
      type: "number",
      defaultValue: 100,
      min: 0,
      step: 1,
      help: "Active paying subscribers billed per month."
    },
    {
      id: "monthlyPrice",
      label: "Monthly Subscription Price",
      type: "number",
      defaultValue: 49,
      min: 0,
      step: 0.01,
      prefix: "$",
      help: "Skool Pro charges 2.9% + $0.30 under $900 per transaction and 3.9% + $0.30 at $900+."
    },
    {
      id: "refundRate",
      label: "Refund & Dispute Reserve",
      type: "number",
      defaultValue: 2,
      min: 0,
      max: 50,
      step: 0.5,
      suffix: "%"
    },
    {
      id: "otherCosts",
      label: "Monthly Content & Ops Costs",
      type: "number",
      defaultValue: 150,
      min: 0,
      step: 10,
      prefix: "$",
      help: "Email marketing, video hosting, moderators, or ad spend."
    },
    {
      id: "skoolAnnualBilling",
      label: "Use Skool Annual Discount ($7.50 / $82 per mo)",
      type: "checkbox",
      defaultValue: false,
      help: "Circle Professional ($89/mo) and Business ($199/mo) already reflect annual billing rates."
    }
  ],
  howItWorks: {
    summary:
      "Models gross member MRR minus fixed monthly platform subscription, percentage transaction cuts, $0.30 per-charge fees, Stripe fees (on Circle), and your refund/ops overhead, while benchmarking all four tiers.",
    formulaSteps: [
      "Gross MRR = Paid Members × Monthly Subscription Price",
      "Skool Fee = Plan SaaS ($9 or $99/mo) + (Gross MRR × 10% Hobby or 2.9%/3.9% Pro) + ($0.30 × Paid Members)",
      "Circle Fee = Plan SaaS ($89 or $199/mo) + (Gross MRR × 2% or 1% platform fee) + Stripe (2.9% + $0.30/member)",
      "Net Monthly Profit = Gross MRR - Total Platform & Processing Fees - Refund Reserve - Ops Costs"
    ],
    feeTable: {
      headers: ["Platform Plan", "Monthly SaaS", "Platform + Card Fee", "Best Revenue Sweet Spot"],
      rows: [
        ["Skool Hobby", "$9/mo ($7.50 annual)", "10.0% + $0.30 (all-in)", "Under ~$1,268/mo MRR"],
        ["Skool Pro", "$99/mo ($82 annual)", "2.9% (<$900) / 3.9% ($900+) + $0.30", "$1,268/mo+ standard tickets"],
        ["Circle Professional", "$89/mo (annual)", "2.0% + Stripe 2.9% + $0.30", "Custom spaces / branding needed"],
        ["Circle Business", "$199/mo (annual)", "1.0% + Stripe 2.9% + $0.30", "Over $11,000/mo MRR on Circle"]
      ]
    }
  },
  tips: [
    {
      title: "Switch off Skool Hobby near $1,268/mo MRR",
      detail:
        "Skool Pro costs $90/mo more in subscription fees ($99 vs. $9) but drops transaction fees by 7.1 percentage points (2.9% vs. 10%), breaking even at roughly $1,268/mo in member revenue."
    },
    {
      title: "Watch Skool Pro's $900 high-ticket jump",
      detail:
        "Single charges of $900 or more on Skool Pro jump from 2.9% to 3.9% + $0.30. Splitting a $1,200 cohort into two $600 monthly installments saves $11.70 per buyer."
    },
    {
      title: "Factor Circle's double-fee stack",
      detail:
        "Circle's 2% (Professional) and 1% (Business) transaction fees sit on top of Stripe's 2.9% + $0.30 domestic card rate, making effective variable fees 4.9% or 3.9% plus $0.30."
    },
    {
      title: "Check Circle Business crossover at $11k MRR",
      detail:
        "Upgrading from Circle Professional ($89 + 2%) to Business ($199 + 1%) adds $110/mo in fixed SaaS and saves 1% of GMV, breaking even at $11,000/mo in gross member revenue."
    }
  ],
  faqs: [
    {
      q: "Does Skool charge Stripe fees on top of 10% or 2.9%?",
      a: "No. Skool acts as Merchant of Record and includes standard card processing inside its 10% + $0.30 (Hobby) and 2.9%/3.9% + $0.30 (Pro) fees."
    },
    {
      q: "Why does Circle cost more per transaction than Skool Pro?",
      a: "Circle charges a 2% fee on Professional or 1% on Business while requiring your own Stripe account, which adds 2.9% + $0.30 per domestic US card payment (4.9% or 3.9% combined)."
    },
    {
      q: "When does Skool Pro become cheaper than Skool Hobby?",
      a: "On monthly billing ($99 vs. $9), the 7.1% fee savings pays back the $90 SaaS gap at $1,267.61/mo in MRR (or ~$1,049/mo if both are billed annually)."
    },
    {
      q: "Are international cards or currency conversions extra?",
      a: "On Circle with Stripe, international cards typically add 1.5% plus 1% currency conversion. Skool handles global checkout and VAT/sales tax remittance as Merchant of Record."
    }
  ],
  testCases: [
    {
      name: "Skool Pro 100 members at $49/mo",
      inputs: {
        plan: "skool_pro",
        memberCount: 100,
        monthlyPrice: 49,
        refundRate: 2,
        otherCosts: 150,
        skoolAnnualBilling: false
      },
      expected: { kpiId: "netMonthlyProfit", approx: 4380.9, tolerance: 0.05 }
    },
    {
      name: "Skool Hobby 25 members at $39/mo",
      inputs: {
        plan: "skool_hobby",
        memberCount: 25,
        monthlyPrice: 39,
        refundRate: 0,
        otherCosts: 0,
        skoolAnnualBilling: false
      },
      expected: { kpiId: "netMonthlyProfit", approx: 861.0, tolerance: 0.05 }
    },
    {
      name: "Circle Professional 100 members at $49/mo",
      inputs: {
        plan: "circle_pro",
        memberCount: 100,
        monthlyPrice: 49,
        refundRate: 2,
        otherCosts: 150,
        skoolAnnualBilling: false
      },
      expected: { kpiId: "netMonthlyProfit", approx: 4292.9, tolerance: 0.05 }
    },
    {
      name: "Skool Pro high-ticket $1,000 cohort (3.9% tier)",
      inputs: {
        plan: "skool_pro",
        memberCount: 10,
        monthlyPrice: 1000,
        refundRate: 0,
        otherCosts: 0,
        skoolAnnualBilling: false
      },
      expected: { kpiId: "netMonthlyProfit", approx: 9508.0, tolerance: 0.05 }
    }
  ]
};

export function compute(values) {
  const plan = typeof values.plan === "string" ? values.plan : "skool_pro";
  const members = Math.max(0, Math.round(Number(values.memberCount) || 0));
  const price = Math.max(0, Number(values.monthlyPrice) || 0);
  const refundRate = Math.min(50, Math.max(0, Number(values.refundRate) || 0));
  const otherCosts = Math.max(0, Number(values.otherCosts) || 0);
  const skoolAnnual = Boolean(values.skoolAnnualBilling);

  const grossMrr = members * price;
  const hasTx = members > 0 && price > 0;
  const fixedPerMember = hasTx ? members * 0.3 : 0;

  const hobbySaas = skoolAnnual ? 7.5 : 9;
  const hobbyPlatformPct = grossMrr * 0.1;
  const hobbyTotalFees = hobbySaas + hobbyPlatformPct + fixedPerMember;

  const proSaas = skoolAnnual ? 82 : 99;
  const proRate = price >= 900 ? 0.039 : 0.029;
  const proPlatformPct = grossMrr * proRate;
  const proTotalFees = proSaas + proPlatformPct + fixedPerMember;

  const circleProSaas = 89;
  const circleProPlatformPct = grossMrr * 0.02;
  const circleStripePct = grossMrr * 0.029;
  const circleProTotalFees = circleProSaas + circleProPlatformPct + circleStripePct + fixedPerMember;

  const circleBizSaas = 199;
  const circleBizPlatformPct = grossMrr * 0.01;
  const circleBizTotalFees = circleBizSaas + circleBizPlatformPct + circleStripePct + fixedPerMember;

  let saasCost = proSaas;
  let platformFee = proPlatformPct;
  let processingFee = fixedPerMember;
  let selectedLabel = "Skool Pro";

  if (plan === "skool_hobby") {
    saasCost = hobbySaas;
    platformFee = hobbyPlatformPct;
    processingFee = fixedPerMember;
    selectedLabel = "Skool Hobby";
  } else if (plan === "circle_pro") {
    saasCost = circleProSaas;
    platformFee = circleProPlatformPct;
    processingFee = circleStripePct + fixedPerMember;
    selectedLabel = "Circle Professional";
  } else if (plan === "circle_business") {
    saasCost = circleBizSaas;
    platformFee = circleBizPlatformPct;
    processingFee = circleStripePct + fixedPerMember;
    selectedLabel = "Circle Business";
  }

  const totalFees = saasCost + platformFee + processingFee;
  const refundCost = grossMrr * (refundRate / 100);
  const netProfit = grossMrr - totalFees - refundCost - otherCosts;
  const netMargin = grossMrr > 0 ? (netProfit / grossMrr) * 100 : 0;
  const effectiveFeeRate = grossMrr > 0 ? (totalFees / grossMrr) * 100 : 0;

  const candidates = [
    { id: "skool_hobby", name: "Skool Hobby", fees: hobbyTotalFees },
    { id: "skool_pro", name: "Skool Pro", fees: proTotalFees },
    { id: "circle_pro", name: "Circle Professional", fees: circleProTotalFees },
    { id: "circle_business", name: "Circle Business", fees: circleBizTotalFees }
  ];
  let cheapest = candidates[0];
  for (let i = 1; i < candidates.length; i++) {
    if (candidates[i].fees < cheapest.fees) {
      cheapest = candidates[i];
    }
  }
  const savingsVsSelected = Math.max(0, totalFees - cheapest.fees);

  const denom = grossMrr > 0 ? grossMrr : Math.max(1, totalFees + refundCost + otherCosts);

  let tone = "bad";
  let verdictTitle = "Unprofitable at current volume";
  if (netMargin >= 70) {
    tone = "good";
    verdictTitle = "High-margin community economics";
  } else if (netMargin >= 35) {
    tone = "warn";
    verdictTitle = "Solid margin — optimize platform tier";
  }

  const verdictDetail =
    cheapest.id === plan
      ? selectedLabel +
        " is the lowest-fee option at $" +
        grossMrr.toFixed(0) +
        "/mo MRR (effective fee rate " +
        effectiveFeeRate.toFixed(1) +
        "%)."
      : cheapest.name +
        " beats " +
        selectedLabel +
        " by $" +
        savingsVsSelected.toFixed(2) +
        "/mo in fees at $" +
        grossMrr.toFixed(0) +
        "/mo gross MRR.";

  return {
    kpis: [
      { id: "netMonthlyProfit", label: "Net Monthly Profit", value: netProfit, format: "currency", highlight: true },
      { id: "netMargin", label: "Net Margin", value: netMargin, format: "percent" },
      { id: "totalPlatformFees", label: "Total Platform & Card Fees", value: totalFees, format: "currency" },
      { id: "effectiveFeeRate", label: "Effective All-In Fee Rate", value: effectiveFeeRate, format: "percent" },
      { id: "grossMrr", label: "Gross Monthly Revenue", value: grossMrr, format: "currency" }
    ],
    breakdown: [
      {
        label: "Net Monthly Profit",
        amount: Math.max(0, netProfit),
        share: Math.max(0, (netProfit / denom) * 100),
        colorKey: "net"
      },
      {
        label: "Platform SaaS + Cut",
        amount: saasCost + platformFee,
        share: ((saasCost + platformFee) / denom) * 100,
        colorKey: "fee"
      },
      {
        label: "Card Processing ($0.30 / Stripe)",
        amount: processingFee,
        share: (processingFee / denom) * 100,
        colorKey: "processing"
      },
      {
        label: "Refunds & Ops Overhead",
        amount: refundCost + otherCosts,
        share: ((refundCost + otherCosts) / denom) * 100,
        colorKey: "cost"
      }
    ],
    verdict: {
      tone,
      title: verdictTitle,
      detail: verdictDetail
    }
  };
}
