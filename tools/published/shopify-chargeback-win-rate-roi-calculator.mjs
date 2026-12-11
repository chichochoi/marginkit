export const meta = {
  slug: "shopify-chargeback-win-rate-roi-calculator",
  category: "payments",
  shortTitle: "Shopify & Stripe Chargeback ROI",
  title: "Shopify & Stripe Chargeback Fee & Dispute ROI Calculator",
  metaDescription: "Calculate true chargeback losses, Shopify and Stripe $15 dispute fees, win-rate recovery, and dispute defense ROI for US e-commerce stores (2026).",
  heroSubtitle: "Estimate monthly chargeback losses, $15-$30 dispute fees, and net ROI from contesting disputes on Shopify Payments and Stripe.",
  badge: "2026 US Rates",
  updatedAt: "2026-12-11",
  queuedOrder: 14,
  inputs: [
    {
      id: "processor",
      label: "Payment Processor & Dispute Mode",
      type: "select",
      defaultValue: "shopify",
      options: [
        { value: "shopify", label: "Shopify Payments ($15 fee, refunded if won)" },
        { value: "stripe_manual", label: "Stripe Standard ($15 fee + $15 counter fee if lost)" },
        { value: "stripe_smart", label: "Stripe Smart Disputes ($15 fee + 30% of won amount)" }
      ],
      help: "Select your US processor dispute fee schedule."
    },
    {
      id: "monthlyDisputes",
      label: "Monthly Chargebacks",
      type: "number",
      defaultValue: 10,
      min: 0,
      max: 10000,
      step: 1,
      help: "Total disputes received per month."
    },
    {
      id: "avgOrderValue",
      label: "Average Disputed Order Value",
      type: "number",
      defaultValue: 120,
      min: 0,
      step: 0.01,
      prefix: "$",
      help: "Gross order amount clawed back per chargeback."
    },
    {
      id: "cogsPercent",
      label: "Product COGS (% of Order)",
      type: "number",
      defaultValue: 35,
      min: 0,
      max: 100,
      step: 0.5,
      suffix: "%",
      help: "Cost of goods sold as a percentage of order value."
    },
    {
      id: "avgShippingCost",
      label: "Shipping & Fulfillment per Order",
      type: "number",
      defaultValue: 8,
      min: 0,
      step: 0.5,
      prefix: "$",
      help: "Outbound postage, packaging, and pick-pack cost."
    },
    {
      id: "winRate",
      label: "Expected Dispute Win Rate",
      type: "number",
      defaultValue: 35,
      min: 0,
      max: 100,
      step: 1,
      suffix: "%",
      help: "Share of contested chargebacks decided in your favor."
    },
    {
      id: "contestDisputes",
      label: "Submit Evidence to Contest Disputes",
      type: "checkbox",
      defaultValue: true,
      help: "Uncheck to model auto-accepting all chargebacks."
    },
    {
      id: "defenseCostPerCase",
      label: "Internal Prep / App Cost per Case",
      type: "number",
      defaultValue: 12,
      min: 0,
      step: 0.5,
      prefix: "$",
      help: "Labor time or chargeback tool cost per contested dispute."
    }
  ],
  howItWorks: {
    summary: "Models total chargeback exposure (clawed-back order revenue, unreturned COGS, shipping, and $15 dispute fees) minus recovered disputes based on your win rate and processor fee rules.",
    formulaSteps: [
      "Gross Exposure (No Contest) = Monthly Disputes x (Order Value + COGS + Shipping + $15 Fee)",
      "Recovered Disputes = Monthly Disputes x (Win Rate / 100) when contesting is enabled",
      "Lost Order & Fulfillment = Unrecovered Disputes x (Order Value + COGS + Shipping)",
      "Dispute Fees = $15 per lost dispute (Shopify), $15 received + $15 lost counter fee (Stripe Standard), or $15 received + 30% of won revenue (Stripe Smart Disputes)",
      "Net Chargeback Loss = Lost Order & Fulfillment + Dispute Fees + Evidence Prep Cost; Dispute ROI = Net Savings / Fighting Cost"
    ],
    feeTable: {
      headers: ["Processor Mode", "Base Fee", "When You Win", "When You Lose"],
      rows: [
        ["Shopify Payments (US)", "$15.00 per dispute", "$15 fee & order amount refunded", "$15 fee forfeited + order loss"],
        ["Stripe Standard (Manual Counter)", "$15.00 received + $15.00 counter", "$15 counter fee refunded ($15 net fee)", "$30.00 total fees forfeited"],
        ["Stripe Smart Disputes (AI)", "$15.00 received fee", "30% of recovered amount ($15 fee kept)", "$15.00 fee forfeited (no 30% fee)"],
        ["Uncontested (Accept All)", "$15.00 received fee", "N/A (0% recovered)", "100% order + COGS + shipping + $15"]
      ]
    }
  },
  tips: [
    {
      title: "Skip fighting sub-break-even orders on Stripe",
      detail: "With Stripe's $15 non-refundable dispute fee plus $15 counter fee on losses, contesting low-ticket orders under $40 with weak evidence often loses more cash than accepting."
    },
    {
      title: "Watch the 0.65%-0.9% dispute ratio threshold",
      detail: "Visa and Mastercard monitoring programs penalize merchants whose monthly dispute ratio exceeds 0.65%-1.0%, which can trigger rolling reserves or account termination."
    },
    {
      title: "Automate carrier delivery & AVS/CVV proofs",
      detail: "Compelling evidence packages with signed delivery confirmation, matching AVS/CVV checks, and customer correspondence lift friendly-fraud win rates above 40%."
    },
    {
      title: "Compare Smart Disputes 30% fee on high AOV orders",
      detail: "Stripe Smart Disputes charges 30% of the recovered amount on wins; for $500+ tickets, manual evidence submission usually beats a $150 success fee."
    }
  ],
  faqs: [
    {
      q: "Does Shopify Payments refund the $15 chargeback fee if I win?",
      a: "Yes. Under 2026 US Shopify Payments terms, Shopify deducts the disputed order amount and a $15 chargeback fee when a dispute opens, and returns both if the card network rules in your favor."
    },
    {
      q: "Why does Stripe charge up to $30 on a lost manual dispute?",
      a: "In the US, Stripe charges a $15 Dispute Fee when a chargeback is received plus a $15 Dispute Countered Fee if you submit evidence. Winning refunds the $15 counter fee, whereas losing forfeits both ($30 total)."
    },
    {
      q: "Why are COGS and shipping included in chargeback loss?",
      a: "When you lose a chargeback on a shipped physical order, you lose the clawed-back payment revenue AND the product cost and shipping you already paid to fulfill an item the buyer rarely returns."
    },
    {
      q: "When does contesting a chargeback have negative ROI?",
      a: "If your expected win rate is below the Break-Even Win Rate—often due to high labor cost per case, missing delivery proof, or low order value—the incremental fees and prep time exceed expected recoveries."
    }
  ],
  testCases: [
    {
      name: "Shopify Payments 35% win rate on $120 AOV",
      inputs: {
        processor: "shopify",
        monthlyDisputes: 10,
        avgOrderValue: 120,
        cogsPercent: 35,
        avgShippingCost: 8,
        winRate: 35,
        contestDisputes: true,
        defenseCostPerCase: 12
      },
      expected: { kpiId: "netLoss", approx: 1322.5, tolerance: 0.05 }
    },
    {
      name: "Stripe Standard 40% win rate with counter fee",
      inputs: {
        processor: "stripe_manual",
        monthlyDisputes: 10,
        avgOrderValue: 120,
        cogsPercent: 35,
        avgShippingCost: 8,
        winRate: 40,
        contestDisputes: true,
        defenseCostPerCase: 15
      },
      expected: { kpiId: "netLoss", approx: 1410, tolerance: 0.05 }
    },
    {
      name: "Stripe Smart Disputes 50% win rate",
      inputs: {
        processor: "stripe_smart",
        monthlyDisputes: 20,
        avgOrderValue: 80,
        cogsPercent: 40,
        avgShippingCost: 6,
        winRate: 50,
        contestDisputes: true,
        defenseCostPerCase: 2
      },
      expected: { kpiId: "netSavings", approx: 900, tolerance: 0.05 }
    }
  ]
};

export function compute(values) {
  const processor =
    values.processor === "stripe_manual" || values.processor === "stripe_smart"
      ? values.processor
      : "shopify";
  const monthlyDisputes = Math.max(
    0,
    Number.isFinite(Number(values.monthlyDisputes)) ? Number(values.monthlyDisputes) : 10
  );
  const aov = Math.max(
    0,
    Number.isFinite(Number(values.avgOrderValue)) ? Number(values.avgOrderValue) : 120
  );
  const cogsPct = Math.min(
    100,
    Math.max(0, Number.isFinite(Number(values.cogsPercent)) ? Number(values.cogsPercent) : 35)
  );
  const shipping = Math.max(
    0,
    Number.isFinite(Number(values.avgShippingCost)) ? Number(values.avgShippingCost) : 8
  );
  const winRatePct = Math.min(
    100,
    Math.max(0, Number.isFinite(Number(values.winRate)) ? Number(values.winRate) : 35)
  );
  const contest =
    values.contestDisputes === undefined
      ? true
      : values.contestDisputes !== false && values.contestDisputes !== "false";
  const defenseCostPerCase = Math.max(
    0,
    Number.isFinite(Number(values.defenseCostPerCase)) ? Number(values.defenseCostPerCase) : 12
  );

  const cogsPerOrder = aov * (cogsPct / 100);
  const fulfillmentPerOrder = cogsPerOrder + shipping;
  const orderPlusFulfillment = aov + fulfillmentPerOrder;

  const grossExposure = monthlyDisputes * (orderPlusFulfillment + 15);

  const effectiveWinRate = contest ? winRatePct / 100 : 0;
  const wonCount = monthlyDisputes * effectiveWinRate;
  const lostCount = monthlyDisputes - wonCount;

  const lostRevenue = lostCount * aov;
  const lostFulfillment = lostCount * fulfillmentPerOrder;

  let disputeFees = monthlyDisputes * 15;
  let incrementalCounterFees = 0;

  if (contest) {
    if (processor === "shopify") {
      disputeFees = lostCount * 15;
    } else if (processor === "stripe_manual") {
      incrementalCounterFees = lostCount * 15;
      disputeFees = monthlyDisputes * 15 + incrementalCounterFees;
    } else {
      incrementalCounterFees = wonCount * aov * 0.3;
      disputeFees = monthlyDisputes * 15 + incrementalCounterFees;
    }
  }

  const defenseCost = contest ? monthlyDisputes * defenseCostPerCase : 0;
  const netLoss = lostRevenue + lostFulfillment + disputeFees + defenseCost;
  const netSavings = grossExposure - netLoss;

  const fightingCost = defenseCost + incrementalCounterFees;
  const disputeRoi = contest && fightingCost > 0 ? (netSavings / fightingCost) * 100 : 0;

  let breakEvenWinRate = 0;
  if (processor === "shopify") {
    const denomBe = orderPlusFulfillment + 15;
    breakEvenWinRate = denomBe > 0 ? (defenseCostPerCase / denomBe) * 100 : 100;
  } else if (processor === "stripe_manual") {
    const denomBe = orderPlusFulfillment + 15;
    breakEvenWinRate = denomBe > 0 ? ((defenseCostPerCase + 15) / denomBe) * 100 : 100;
  } else {
    const denomBe = orderPlusFulfillment - aov * 0.3;
    breakEvenWinRate = denomBe > 0 ? (defenseCostPerCase / denomBe) * 100 : 100;
  }
  breakEvenWinRate = Math.min(100, Math.max(0, breakEvenWinRate));

  const denom = Math.max(grossExposure, netLoss, 1);

  let tone = "good";
  let title = "Positive dispute defense ROI";
  let detail =
    "Contesting saves $" +
    netSavings.toFixed(2) +
    "/mo (" +
    disputeRoi.toFixed(1) +
    "% ROI) with a " +
    breakEvenWinRate.toFixed(1) +
    "% break-even win rate.";

  if (!contest || monthlyDisputes === 0) {
    tone = monthlyDisputes === 0 ? "good" : "warn";
    title = monthlyDisputes === 0 ? "No monthly chargebacks" : "Disputes auto-accepted";
    detail =
      monthlyDisputes === 0
        ? "Enter monthly chargebacks above 0 to estimate dispute losses and recovery ROI."
        : "Auto-accepting costs $" +
          netLoss.toFixed(2) +
          "/mo; contesting breaks even above a " +
          breakEvenWinRate.toFixed(1) +
          "% win rate.";
  } else if (netSavings <= 0) {
    tone = "bad";
    title = "Contesting costs exceed recovery";
    detail =
      "Net contesting result is -$" +
      Math.abs(netSavings).toFixed(2) +
      "/mo. You need a " +
      breakEvenWinRate.toFixed(1) +
      "% win rate to break even.";
  } else if (disputeRoi < 100) {
    tone = "warn";
    title = "Modest dispute recovery ROI";
    detail =
      "Contesting saves $" +
      netSavings.toFixed(2) +
      "/mo (" +
      disputeRoi.toFixed(1) +
      "% ROI); focus evidence on higher-ticket orders.";
  }

  return {
    kpis: [
      {
        id: "netLoss",
        label: "Monthly Net Chargeback Loss",
        value: netLoss,
        format: "currency",
        highlight: true
      },
      {
        id: "netSavings",
        label: "Net Savings from Contesting",
        value: netSavings,
        format: "currency"
      },
      {
        id: "disputeRoi",
        label: "Dispute Defense ROI",
        value: disputeRoi,
        format: "percent"
      },
      {
        id: "breakEvenWinRate",
        label: "Break-Even Win Rate",
        value: breakEvenWinRate,
        format: "percent"
      },
      {
        id: "disputeFees",
        label: "Total Dispute Fees",
        value: disputeFees,
        format: "currency"
      }
    ],
    breakdown: [
      {
        label: "Recovered Value (Net Savings)",
        amount: Math.max(0, netSavings),
        share: (Math.max(0, netSavings) / denom) * 100,
        colorKey: "net"
      },
      {
        label: "Unrecovered Order Revenue",
        amount: lostRevenue,
        share: (lostRevenue / denom) * 100,
        colorKey: "cost"
      },
      {
        label: "Lost COGS & Shipping",
        amount: lostFulfillment,
        share: (lostFulfillment / denom) * 100,
        colorKey: "tax"
      },
      {
        label: "Dispute Fees",
        amount: disputeFees,
        share: (disputeFees / denom) * 100,
        colorKey: "fee"
      },
      {
        label: "Evidence & Ops Cost",
        amount: defenseCost,
        share: (defenseCost / denom) * 100,
        colorKey: "processing"
      }
    ],
    verdict: {
      tone,
      title,
      detail
    }
  };
}
