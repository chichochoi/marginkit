export const meta = {
  slug: "meta-ads-cpa-break-even-roas-calculator",
  category: "ecommerce",
  shortTitle: "Meta Ads Break-Even ROAS",
  title: "Meta Ads Max CPA & Break-Even ROAS Calculator (2026)",
  metaDescription:
    "Calculate your Meta Ads break-even ROAS, maximum allowable CPA, and target scaling ROAS after COGS, shipping, 2026 US payment fees, and refunds.",
  heroSubtitle:
    "Find your exact Facebook & Instagram Ads break-even ROAS, max CPA ceiling, and profitable scaling targets per order.",
  badge: "2026 US Rates",
  updatedAt: "2026-12-23",
  queuedOrder: 26,
  inputs: [
    {
      id: "aov",
      label: "Average Order Value (AOV)",
      type: "number",
      defaultValue: 85,
      min: 0,
      step: 0.01,
      prefix: "$",
      help: "Net revenue collected per order before product and shipping costs."
    },
    {
      id: "cogs",
      label: "Product Cost (COGS)",
      type: "number",
      defaultValue: 24,
      min: 0,
      step: 0.01,
      prefix: "$",
      help: "Landed unit cost including manufacturing, packaging, and inbound freight."
    },
    {
      id: "shippingCost",
      label: "Fulfillment & Shipping Cost",
      type: "number",
      defaultValue: 7.5,
      min: 0,
      step: 0.01,
      prefix: "$",
      help: "Pick-and-pack fee plus outbound carrier label cost absorbed per order."
    },
    {
      id: "processingMode",
      label: "Payment Processing Rate (2026 US)",
      type: "select",
      defaultValue: "shopify_basic",
      options: [
        { value: "shopify_basic", label: "Shopify Payments Basic (2.9% + $0.30)" },
        { value: "shopify_grow", label: "Shopify Payments Grow (2.7% + $0.30)" },
        { value: "shopify_advanced", label: "Shopify Payments Advanced (2.5% + $0.30)" },
        { value: "stripe_std", label: "Stripe Standard (2.9% + $0.30)" },
        { value: "paypal_checkout", label: "PayPal Checkout (3.49% + $0.49)" }
      ]
    },
    {
      id: "refundRate",
      label: "Refund & Return Allowance",
      type: "number",
      defaultValue: 4,
      min: 0,
      max: 50,
      step: 0.5,
      suffix: "%",
      help: "Buffer for returns, reships, and payment disputes as a share of AOV."
    },
    {
      id: "targetNetMargin",
      label: "Target Net Profit Margin",
      type: "number",
      defaultValue: 15,
      min: 0,
      max: 80,
      step: 1,
      suffix: "%",
      help: "Desired post-ad contribution margin used to set your Target Scaling ROAS."
    },
    {
      id: "actualCpa",
      label: "Current Meta Ads CPA",
      type: "number",
      defaultValue: 28,
      min: 0,
      step: 0.01,
      prefix: "$",
      help: "Current Cost Per Acquisition in Meta Ads Manager to test real order profit."
    }
  ],
  howItWorks: {
    summary:
      "Subtracts landed COGS, fulfillment, 2026 US payment processing fees, and a refund reserve from AOV to find your pre-ad contribution margin (Max Break-Even CPA), then divides AOV by that margin to compute Break-Even ROAS and Target Scaling ROAS.",
    formulaSteps: [
      "Payment Processing Fee = (AOV × Gateway Rate) + Fixed Per-Order Fee",
      "Refund Reserve = AOV × (Refund Rate % ÷ 100)",
      "Max Break-Even CPA = AOV − COGS − Fulfillment & Shipping − Payment Processing − Refund Reserve",
      "Break-Even ROAS = AOV ÷ Max Break-Even CPA",
      "Target Scaling ROAS = AOV ÷ (Max Break-Even CPA − (AOV × Target Net Margin %))"
    ],
    feeTable: {
      headers: ["US Payment Gateway", "2026 Standard Online Rate", "Notes"],
      rows: [
        ["Shopify Payments (Basic)", "2.9% + $0.30", "Default US Basic plan online card rate"],
        ["Shopify Payments (Grow / Advanced)", "2.7% or 2.5% + $0.30", "Lower card rate on higher Shopify tiers"],
        ["Stripe Standard", "2.9% + $0.30", "Standard US domestic card processing"],
        ["PayPal Checkout", "3.49% + $0.49", "Higher blended rate; lowers max CPA"]
      ]
    }
  },
  tips: [
    {
      title: "Bid to contribution margin, not blended ROAS",
      detail:
        "Meta's default Purchase ROAS ignores COGS, shipping, and refunds. Set automated rules using your Break-Even CPA so high-shipping SKUs do not quietly burn cash."
    },
    {
      title: "Raise AOV with bundles or free-shipping thresholds",
      detail:
        "Because fulfillment ($7–$10) and fixed $0.30 gateway fees stay nearly flat, increasing AOV by 20% often expands Max Break-Even CPA by 30% or more."
    },
    {
      title: "Account for 7-day click vs. 1-day view attribution",
      detail:
        "If Meta Ads Manager reports inflated view-through conversions, add a 10–15% safety buffer above your Break-Even ROAS before scaling daily budgets."
    },
    {
      title: "Factor repeat purchase LTV separately",
      detail:
        "Acquiring first-time buyers at Break-Even CPA (0% Day-1 margin) only works if you verify 60-to-90-day cohort retention and email/SMS payback."
    }
  ],
  faqs: [
    {
      q: "What is Break-Even ROAS on Meta Ads?",
      a: "Break-Even ROAS is the minimum Return on Ad Spend needed so your ad-attributed revenue covers COGS, shipping, payment processing, refunds, and ad spend with $0 profit or loss. It equals 1 divided by your pre-ad gross margin percentage."
    },
    {
      q: "How is Max Allowable CPA different from Target CPA?",
      a: "Max Allowable CPA (Break-Even CPA) is the absolute ceiling you can pay for a conversion before losing money on the first order. Target CPA subtracts your desired net profit margin (for example, 15% of AOV) so every purchase contributes cash flow."
    },
    {
      q: "Why include a refund reserve in a Meta Ads calculator?",
      a: "Meta charges you for impressions and clicks regardless of whether a customer later returns the item. Even a 4%–6% return rate reduces true contribution margin and raises your real Break-Even ROAS."
    },
    {
      q: "Should sales tax be included in Average Order Value (AOV)?",
      a: "No. Sales tax collected from US buyers is remitted to states and is not revenue. Enter your pre-tax order value (product price plus any buyer-paid shipping) for accurate CPA and ROAS targets."
    }
  ],
  testCases: [
    {
      name: "Standard $85 DTC order (Shopify Basic)",
      inputs: {
        aov: 85,
        cogs: 24,
        shippingCost: 7.5,
        processingMode: "shopify_basic",
        refundRate: 4,
        targetNetMargin: 15,
        actualCpa: 28
      },
      expected: { kpiId: "breakEvenCpa", approx: 47.34, tolerance: 0.05 }
    },
    {
      name: "Low-margin $45 item with PayPal Checkout",
      inputs: {
        aov: 45,
        cogs: 16,
        shippingCost: 6,
        processingMode: "paypal_checkout",
        refundRate: 5,
        targetNetMargin: 15,
        actualCpa: 22
      },
      expected: { kpiId: "breakEvenRoas", approx: 2.41, tolerance: 0.02 }
    },
    {
      name: "High-ticket $150 order (Shopify Advanced)",
      inputs: {
        aov: 150,
        cogs: 40,
        shippingCost: 10,
        processingMode: "shopify_advanced",
        refundRate: 3,
        targetNetMargin: 20,
        actualCpa: 45
      },
      expected: { kpiId: "netProfit", approx: 46.45, tolerance: 0.05 }
    }
  ]
};

export function compute(values) {
  const aov = Math.max(0, Number(values.aov) || 0);
  const cogs = Math.max(0, Number(values.cogs) || 0);
  const shippingCost = Math.max(0, Number(values.shippingCost) || 0);
  const refundRatePct = Math.min(99, Math.max(0, Number(values.refundRate) || 0));
  const targetNetMarginPct = Math.min(95, Math.max(0, Number(values.targetNetMargin) || 0));
  const actualCpa = Math.max(0, Number(values.actualCpa) || 0);

  const rates = {
    shopify_basic: { pct: 0.029, fixed: 0.3 },
    shopify_grow: { pct: 0.027, fixed: 0.3 },
    shopify_advanced: { pct: 0.025, fixed: 0.3 },
    stripe_std: { pct: 0.029, fixed: 0.3 },
    paypal_checkout: { pct: 0.0349, fixed: 0.49 }
  };
  const gateway = rates[values.processingMode] || rates.shopify_basic;

  const processingFee = aov > 0 ? aov * gateway.pct + gateway.fixed : 0;
  const refundAllowance = aov * (refundRatePct / 100);
  const fulfillmentAndCogs = cogs + shippingCost;
  const contributionBeforeAds = aov - fulfillmentAndCogs - processingFee - refundAllowance;

  const breakEvenCpa = Math.max(0, contributionBeforeAds);
  const breakEvenRoas = contributionBeforeAds > 0 ? aov / contributionBeforeAds : 0;

  const desiredProfit = aov * (targetNetMarginPct / 100);
  const targetContribution = contributionBeforeAds - desiredProfit;
  const targetMaxCpa = Math.max(0, targetContribution);
  const targetScalingRoas = targetContribution > 0 ? aov / targetContribution : 0;

  const netProfitPerOrder = contributionBeforeAds - actualCpa;
  const netMarginPct = aov > 0 ? (netProfitPerOrder / aov) * 100 : 0;
  const actualRoas = actualCpa > 0 ? aov / actualCpa : 0;
  const denom = aov > 0 ? aov : 1;

  let tone = "good";
  let title = "Ready to scale Meta campaigns";
  let detail =
    "Break-even CPA is $" +
    breakEvenCpa.toFixed(2) +
    " (" +
    breakEvenRoas.toFixed(2) +
    "x ROAS). Target CPA for " +
    targetNetMarginPct.toFixed(0) +
    "% net margin is $" +
    targetMaxCpa.toFixed(2) +
    " (" +
    targetScalingRoas.toFixed(2) +
    "x ROAS).";

  if (contributionBeforeAds <= 0) {
    tone = "bad";
    title = "Negative margin before ad spend";
    detail =
      "COGS, fulfillment, processing, and refunds exceed your AOV. Increase pricing or cut unit costs before running Meta ads.";
  } else if (actualCpa > 0 && netProfitPerOrder < 0) {
    tone = "bad";
    title = "Unprofitable at current CPA";
    detail =
      "Your $" +
      actualCpa.toFixed(2) +
      " CPA exceeds your $" +
      breakEvenCpa.toFixed(2) +
      " max break-even CPA. You need at least " +
      breakEvenRoas.toFixed(2) +
      "x ROAS to break even.";
  } else if (targetScalingRoas === 0 || (actualCpa > 0 && netMarginPct < targetNetMarginPct)) {
    tone = "warn";
    title = "Profitable, below target scaling margin";
    detail =
      "Current net profit is $" +
      netProfitPerOrder.toFixed(2) +
      "/order (" +
      netMarginPct.toFixed(1) +
      "%). Lower CPA to $" +
      targetMaxCpa.toFixed(2) +
      " (" +
      targetScalingRoas.toFixed(2) +
      "x ROAS) to hit your " +
      targetNetMarginPct.toFixed(0) +
      "% margin target.";
  } else if (actualCpa > 0) {
    detail =
      "At $" +
      actualCpa.toFixed(2) +
      " CPA (" +
      actualRoas.toFixed(2) +
      "x ROAS), you keep $" +
      netProfitPerOrder.toFixed(2) +
      "/order (" +
      netMarginPct.toFixed(1) +
      "% net margin) vs. " +
      breakEvenRoas.toFixed(2) +
      "x break-even.";
  }

  return {
    kpis: [
      { id: "breakEvenCpa", label: "Max Break-Even CPA", value: breakEvenCpa, format: "currency", highlight: true },
      { id: "breakEvenRoas", label: "Break-Even ROAS (x)", value: breakEvenRoas, format: "number" },
      { id: "targetRoas", label: "Target Scaling ROAS (x)", value: targetScalingRoas, format: "number" },
      { id: "netProfit", label: "Net Profit at Current CPA", value: netProfitPerOrder, format: "currency" },
      { id: "netMargin", label: "Net Margin at Current CPA", value: netMarginPct, format: "percent" }
    ],
    breakdown: [
      {
        label: "Net Profit",
        amount: Math.max(0, netProfitPerOrder),
        share: Math.max(0, (netProfitPerOrder / denom) * 100),
        colorKey: "net"
      },
      {
        label: "Meta Ad Spend (CPA)",
        amount: actualCpa,
        share: (actualCpa / denom) * 100,
        colorKey: "fee"
      },
      {
        label: "Payment Processing",
        amount: processingFee,
        share: (processingFee / denom) * 100,
        colorKey: "processing"
      },
      {
        label: "COGS & Shipping",
        amount: fulfillmentAndCogs,
        share: (fulfillmentAndCogs / denom) * 100,
        colorKey: "cost"
      },
      {
        label: "Refund Reserve",
        amount: refundAllowance,
        share: (refundAllowance / denom) * 100,
        colorKey: "cost"
      }
    ],
    verdict: {
      tone: tone,
      title: title,
      detail: detail
    }
  };
}
