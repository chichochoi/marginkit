export const meta = {
  slug: "klarna-affirm-afterpay-merchant-fee-roi-calculator",
  category: "payments",
  shortTitle: "BNPL Merchant Fee ROI",
  title: "BNPL Merchant Fee ROI Calculator (Klarna, Affirm, Afterpay)",
  metaDescription:
    "Compare Klarna, Affirm, and Afterpay merchant fees (5.99% + $0.30) against AOV and conversion lift vs. 2.9% credit cards to calculate net BNPL ROI.",
  heroSubtitle:
    "Compare BNPL processing costs against conversion and AOV lift to see if Klarna, Affirm, or Afterpay increases net monthly profit.",
  badge: "2026 US Rates",
  updatedAt: "2026-12-11",
  queuedOrder: 21,
  inputs: [
    {
      id: "provider",
      label: "BNPL Provider & Rate Tier",
      type: "select",
      defaultValue: "klarna",
      options: [
        { value: "klarna", label: "Klarna Pay in 4 / Financing (5.99% + $0.30)" },
        { value: "affirm", label: "Affirm / Shop Pay Installments (5.99% + $0.30)" },
        { value: "afterpay", label: "Afterpay Pay in 4 (6.00% + $0.30)" },
        { value: "enterprise", label: "Negotiated High-Volume BNPL (4.90% + $0.30)" }
      ],
      help: "Standard published 2026 US merchant rates for Stripe, Shopify Payments, and Square integrations."
    },
    {
      id: "monthlyOrders",
      label: "Baseline Monthly Orders (Without BNPL)",
      type: "number",
      defaultValue: 250,
      min: 1,
      step: 1
    },
    {
      id: "baselineAov",
      label: "Baseline Average Order Value (AOV)",
      type: "number",
      defaultValue: 120,
      min: 1,
      step: 1,
      prefix: "$"
    },
    {
      id: "grossMarginPct",
      label: "Product Gross Margin (Before Processing Fees)",
      type: "number",
      defaultValue: 55,
      min: 1,
      max: 99,
      step: 0.5,
      suffix: "%",
      help: "Revenue minus COGS, packaging, and fulfillment shipping before payment fees."
    },
    {
      id: "cardFeePct",
      label: "Standard Credit Card Processing Rate",
      type: "number",
      defaultValue: 2.9,
      min: 0,
      max: 15,
      step: 0.1,
      suffix: "%",
      help: "Baseline card rate (e.g., 2.9% + $0.30 on Stripe/Shopify Basic) that BNPL competes against."
    },
    {
      id: "bnplSharePct",
      label: "Checkout Share Paid via BNPL",
      type: "number",
      defaultValue: 20,
      min: 0,
      max: 100,
      step: 1,
      suffix: "%",
      help: "Percent of total monthly orders completed using Klarna, Affirm, or Afterpay."
    },
    {
      id: "conversionLiftPct",
      label: "Incremental Conversion Lift from BNPL",
      type: "number",
      defaultValue: 10,
      min: 0,
      max: 100,
      step: 0.5,
      suffix: "%",
      help: "Net new orders gained from shoppers who would have abandoned checkout without installments."
    },
    {
      id: "aovLiftPct",
      label: "BNPL Order AOV Lift vs. Card",
      type: "number",
      defaultValue: 25,
      min: 0,
      max: 200,
      step: 1,
      suffix: "%",
      help: "Extra basket size on BNPL orders compared to standard card orders."
    },
    {
      id: "shopifyThirdPartyPct",
      label: "Shopify 3rd-Party Gateway Surcharge",
      type: "select",
      defaultValue: "0",
      options: [
        { value: "0", label: "0% — Native (Shopify Payments / Stripe Direct / Woo)" },
        { value: "2", label: "2.0% — Shopify Basic (External BNPL Gateway)" },
        { value: "1", label: "1.0% — Shopify Grow Plan (External BNPL Gateway)" },
        { value: "0.6", label: "0.6% — Shopify Advanced (External BNPL Gateway)" }
      ],
      help: "Shopify waives this fee on Shop Pay Installments (Affirm) but charges it on external BNPL gateways."
    }
  ],
  howItWorks: {
    summary:
      "Models your baseline card-only monthly profit and compares it against a BNPL-enabled checkout, factoring in incremental conversion lift, BNPL AOV lift, card cannibalization, and 2026 merchant processing fees.",
    formulaSteps: [
      "Baseline Net Profit = (Orders × AOV × Gross Margin %) − [(Baseline Revenue × Card Rate %) + (Orders × $0.30)]",
      "Total Orders With BNPL = Baseline Orders × (1 + Conversion Lift %); split into BNPL Share % and remaining Card Share",
      "BNPL Revenue = BNPL Orders × Baseline AOV × (1 + AOV Lift %); Card Revenue = Card Orders × Baseline AOV",
      "BNPL Fees = BNPL Revenue × (BNPL Rate % + Shopify 3rd-Party Surcharge %) + (BNPL Orders × $0.30)",
      "Net Monthly Profit Lift = (Total Gross Profit − Card Fees − BNPL Fees) − Baseline Net Profit"
    ],
    feeTable: {
      headers: ["Provider / Channel", "2026 Standard US Rate", "Best Fit & Notes"],
      rows: [
        ["Klarna (via Stripe / Direct)", "5.99% + $0.30", "Pay in 4 & monthly financing; broad consumer app discovery"],
        ["Affirm / Shop Pay Installments", "5.99% + $0.30", "0% Shopify third-party surcharge when run via Shopify Payments"],
        ["Afterpay (via Square / Stripe)", "6.00% + $0.30", "Strong mobile fashion & beauty checkout conversion"],
        ["Standard Credit Card Baseline", "2.40%–2.90% + $0.30", "Lower fee baseline; merchant absorbs chargeback/fraud risk"],
        ["Shopify 3rd-Party Surcharge", "+0.6% to +2.0%", "Stacks on external BNPL gateways outside Shopify Payments"]
      ]
    }
  },
  tips: [
    {
      title: "Guard against pure card cannibalization",
      detail:
        "If existing card buyers simply switch to BNPL with zero conversion or AOV lift, you pay ~3.1% extra per order straight out of net profit."
    },
    {
      title: "Keep gross margin above 40% before BNPL",
      detail:
        "Because 6% BNPL fees come off gross order value rather than profit, a 25% gross margin product loses almost a quarter of its unit contribution to processing."
    },
    {
      title: "Avoid Shopify third-party fee stacking",
      detail:
        "Running an external BNPL gateway on Shopify Basic adds a 2% penalty on top of 5.99% BNPL fees (7.99% total). Use Shop Pay Installments or native integrations whenever possible."
    },
    {
      title: "Gate BNPL above a minimum cart threshold",
      detail:
        "Hide BNPL messaging on sub-$50 carts and advertise installments on $100+ items or bundles where AOV lift is highest."
    }
  ],
  faqs: [
    {
      q: "Why do Klarna, Affirm, and Afterpay charge ~5.99% instead of 2.9%?",
      a: "BNPL providers pay you the full order amount upfront while assuming consumer credit underwriting, installment collection, and default risk. Their 5.99%–6.00% + $0.30 rate bundles standard card processing with consumer financing and non-payment risk."
    },
    {
      q: "What conversion and AOV lift do I need to break even on BNPL?",
      a: "Most stores with 50%+ gross margins break even around 4%–6% combined conversion or AOV lift when BNPL represents 20% of checkout share. Low-margin stores (under 30% gross margin) require substantially higher conversion lift to justify the 3% rate premium over cards."
    },
    {
      q: "Does Affirm / Shop Pay Installments trigger Shopify's third-party fee?",
      a: "No. In the US, Shop Pay Installments is powered by Affirm inside Shopify Payments, so Shopify waives its 0.6%–2.0% third-party transaction surcharge. External BNPL gateways outside Shopify Payments still incur that surcharge."
    },
    {
      q: "Do BNPL providers refund their 5.99% merchant fee on customer returns?",
      a: "In most standard US merchant agreements (including Stripe BNPL and Afterpay), the variable percentage fee and $0.30 fixed fee are not refunded when an order is returned, making high-return categories harder to run profitably on BNPL."
    }
  ],
  testCases: [
    {
      name: "Default Klarna 10% conversion lift and 25% AOV lift",
      inputs: {
        provider: "klarna",
        monthlyOrders: 250,
        baselineAov: 120,
        grossMarginPct: 55,
        cardFeePct: 2.9,
        bnplSharePct: 20,
        conversionLiftPct: 10,
        aovLiftPct: 25,
        shopifyThirdPartyPct: "0"
      },
      expected: { kpiId: "netProfitLift", approx: 2160.23, tolerance: 0.05 }
    },
    {
      name: "Zero-lift Afterpay cannibalization on Shopify Basic",
      inputs: {
        provider: "afterpay",
        monthlyOrders: 200,
        baselineAov: 100,
        grossMarginPct: 40,
        cardFeePct: 2.9,
        bnplSharePct: 25,
        conversionLiftPct: 0,
        aovLiftPct: 0,
        shopifyThirdPartyPct: "2"
      },
      expected: { kpiId: "netProfitLift", approx: -255.0, tolerance: 0.05 }
    },
    {
      name: "Low-margin store with modest 4% lift",
      inputs: {
        provider: "affirm",
        monthlyOrders: 100,
        baselineAov: 80,
        grossMarginPct: 25,
        cardFeePct: 2.9,
        bnplSharePct: 30,
        conversionLiftPct: 4,
        aovLiftPct: 5,
        shopifyThirdPartyPct: "0"
      },
      expected: { kpiId: "netProfitLift", approx: 16.12, tolerance: 0.05 }
    }
  ]
};

export function compute(values) {
  const provider = String(values.provider || "klarna");
  let bnplRatePct = 5.99;
  const bnplFixed = 0.3;
  if (provider === "afterpay") {
    bnplRatePct = 6.0;
  } else if (provider === "enterprise") {
    bnplRatePct = 4.9;
  }

  const baselineOrders = Math.max(0, Number(values.monthlyOrders) || 0);
  const baselineAov = Math.max(0, Number(values.baselineAov) || 0);
  const grossMarginPct = Math.min(100, Math.max(0, Number(values.grossMarginPct) || 0));
  const cardFeePct = Math.max(0, Number(values.cardFeePct) || 0);
  const cardFixed = 0.3;
  const bnplSharePct = Math.min(100, Math.max(0, Number(values.bnplSharePct) || 0));
  const conversionLiftPct = Math.max(0, Number(values.conversionLiftPct) || 0);
  const aovLiftPct = Math.max(0, Number(values.aovLiftPct) || 0);
  const thirdPartyPct = Math.max(0, Number(values.shopifyThirdPartyPct) || 0);

  const baselineRevenue = baselineOrders * baselineAov;
  const baselineCogs = baselineRevenue * (1 - grossMarginPct / 100);
  const baselineCardFees =
    baselineOrders > 0 ? baselineRevenue * (cardFeePct / 100) + baselineOrders * cardFixed : 0;
  const baselineNetProfit = baselineRevenue - baselineCogs - baselineCardFees;

  const totalOrders = baselineOrders * (1 + conversionLiftPct / 100);
  const bnplOrders = totalOrders * (bnplSharePct / 100);
  const cardOrders = totalOrders - bnplOrders;

  const bnplAov = baselineAov * (1 + aovLiftPct / 100);
  const bnplRevenue = bnplOrders * bnplAov;
  const cardRevenue = cardOrders * baselineAov;
  const totalRevenue = bnplRevenue + cardRevenue;

  const totalCogs = totalRevenue * (1 - grossMarginPct / 100);
  const cardFeesWithBnpl =
    cardOrders > 0 ? cardRevenue * (cardFeePct / 100) + cardOrders * cardFixed : 0;
  const effectiveBnplRatePct = bnplRatePct + thirdPartyPct;
  const bnplFees =
    bnplOrders > 0 ? bnplRevenue * (effectiveBnplRatePct / 100) + bnplOrders * bnplFixed : 0;
  const totalFees = cardFeesWithBnpl + bnplFees;

  const netProfitWithBnpl = totalRevenue - totalCogs - totalFees;
  const netProfitLift = netProfitWithBnpl - baselineNetProfit;
  const incrementalRevenue = totalRevenue - baselineRevenue;
  const blendedFeeRate = totalRevenue > 0 ? (totalFees / totalRevenue) * 100 : 0;
  const bnplFeeRoi = bnplFees > 0 ? (netProfitLift / bnplFees) * 100 : 0;

  const denom = totalRevenue > 0 ? totalRevenue : 1;

  let tone = "bad";
  let title = "Negative BNPL ROI (Fee Drag)";
  let detail =
    "BNPL processing fees exceed the gross profit gained from conversion and AOV lift by $" +
    Math.abs(netProfitLift).toFixed(2) +
    "/mo.";

  if (netProfitLift > 0 && bnplFeeRoi >= 50) {
    tone = "good";
    title = "Strong Positive BNPL ROI";
    detail =
      "BNPL adds $" +
      netProfitLift.toFixed(2) +
      "/mo in net profit (" +
      bnplFeeRoi.toFixed(0) +
      "% ROI on BNPL fees) after accounting for card cannibalization.";
  } else if (netProfitLift > 0) {
    tone = "warn";
    title = "Marginal BNPL ROI";
    detail =
      "BNPL nets +$" +
      netProfitLift.toFixed(2) +
      "/mo (" +
      bnplFeeRoi.toFixed(0) +
      "% ROI on BNPL fees), leaving a thin buffer if returns rise or lift softens.";
  }

  return {
    kpis: [
      { id: "netProfitLift", label: "Net Monthly Profit Lift", value: netProfitLift, format: "currency", highlight: true },
      { id: "netProfitWithBnpl", label: "Total Monthly Net Profit", value: netProfitWithBnpl, format: "currency" },
      { id: "incrementalRevenue", label: "Incremental Revenue", value: incrementalRevenue, format: "currency" },
      { id: "bnplFees", label: "Monthly BNPL Fees", value: bnplFees, format: "currency" },
      { id: "blendedFeeRate", label: "Blended Processing Rate", value: blendedFeeRate, format: "percent" },
      { id: "bnplFeeRoi", label: "ROI on BNPL Fee Spend", value: bnplFeeRoi, format: "percent" }
    ],
    breakdown: [
      {
        label: "Net Profit (With BNPL)",
        amount: Math.max(0, netProfitWithBnpl),
        share: Math.max(0, (netProfitWithBnpl / denom) * 100),
        colorKey: "net"
      },
      {
        label: "COGS & Fulfillment",
        amount: totalCogs,
        share: (totalCogs / denom) * 100,
        colorKey: "cost"
      },
      {
        label: "BNPL Processing Fees",
        amount: bnplFees,
        share: (bnplFees / denom) * 100,
        colorKey: "fee"
      },
      {
        label: "Standard Card Fees",
        amount: cardFeesWithBnpl,
        share: (cardFeesWithBnpl / denom) * 100,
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
