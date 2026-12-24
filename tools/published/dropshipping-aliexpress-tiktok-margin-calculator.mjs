export const meta = {
  slug: "dropshipping-aliexpress-tiktok-margin-calculator",
  category: "ecommerce",
  shortTitle: "Dropshipping Margin Calculator",
  title: "US Dropshipping Margin, Ad CPA & Refund Buffer Calculator",
  metaDescription:
    "Calculate true US dropshipping net profit, break-even ROAS, and contribution margin after supplier COGS, Shopify Payments fees, ad CPA, and refund reserves.",
  heroSubtitle:
    "Model your real per-order dropshipping profit after supplier shipping, Shopify processing, Meta or TikTok ad CPA, and dispute reserves.",
  badge: "2026 US Rates",
  updatedAt: "2026-12-24",
  queuedOrder: 27,
  inputs: [
    {
      id: "salePrice",
      label: "Product Sale Price",
      type: "number",
      defaultValue: 49.99,
      min: 0,
      step: 0.01,
      prefix: "$",
      help: "Retail price charged to the customer before shipping."
    },
    {
      id: "shippingCharged",
      label: "Customer Shipping Paid",
      type: "number",
      defaultValue: 0,
      min: 0,
      step: 0.01,
      prefix: "$",
      help: "Checkout shipping fee collected from the buyer ($0 for free shipping)."
    },
    {
      id: "supplierCost",
      label: "Supplier Product Cost",
      type: "number",
      defaultValue: 11.5,
      min: 0,
      step: 0.01,
      prefix: "$",
      help: "Unit cost from AliExpress, CJdropshipping, Zendrop, or a private agent."
    },
    {
      id: "supplierShipping",
      label: "Supplier Shipping Cost",
      type: "number",
      defaultValue: 4.5,
      min: 0,
      step: 0.01,
      prefix: "$",
      help: "Per-order US line-haul shipping paid to your supplier or 3PL."
    },
    {
      id: "adCpa",
      label: "Ad Cost Per Purchase (CPA)",
      type: "number",
      defaultValue: 16.0,
      min: 0,
      step: 0.01,
      prefix: "$",
      help: "Blended Meta, TikTok, or Google Ads acquisition cost per order."
    },
    {
      id: "shopifyPlan",
      label: "Shopify Plan & Processing Rate",
      type: "select",
      defaultValue: "basic",
      options: [
        { value: "basic", label: "Shopify Basic (2.9% + $0.30)" },
        { value: "grow", label: "Shopify Grow (2.7% + $0.30)" },
        { value: "advanced", label: "Shopify Advanced (2.5% + $0.30)" },
        {
          value: "third_party_basic",
          label: "Basic + 3rd-Party Gateway (2.9% + $0.30 + 2.0%)"
        }
      ],
      help: "2026 US standard online card rate; third-party gateways add a 2.0% fee on Basic."
    },
    {
      id: "refundReservePct",
      label: "Refund & Return Buffer",
      type: "number",
      defaultValue: 5,
      min: 0,
      max: 50,
      step: 0.5,
      suffix: "%",
      help: "Percentage of gross order revenue reserved for refunds, lost parcels, and reships."
    },
    {
      id: "includeChargebackBuffer",
      label: "Include Chargeback Dispute Buffer ($0.23/order)",
      type: "checkbox",
      defaultValue: false,
      help: "Models a 1.5% dispute rate against Shopify Payments' $15 US chargeback fee."
    }
  ],
  howItWorks: {
    summary:
      "Subtracts supplier product and shipping COGS, Shopify Payments processing (plus optional third-party gateway surcharge), blended ad CPA, and a refund/dispute reserve from gross order revenue.",
    formulaSteps: [
      "Gross Revenue = Product Sale Price + Customer Shipping Paid",
      "Processing & Gateway Fees = (Gross Revenue × Card Rate) + $0.30 + (Gross Revenue × Third-Party Rate)",
      "Refund & Dispute Buffer = (Gross Revenue × Refund Buffer %) + ($0.225 if chargeback buffer enabled)",
      "Break-Even ROAS = Gross Revenue ÷ (Gross Revenue - Supplier COGS - Fees - Buffers)",
      "Net Profit = Gross Revenue - Supplier COGS - Processing & Gateway Fees - Refund Buffer - Ad CPA"
    ],
    feeTable: {
      headers: ["Cost Component", "2026 US Standard Rate", "Notes"],
      rows: [
        ["Shopify Basic Processing", "2.9% + $0.30", "Standard domestic US online cards"],
        ["Shopify Grow Processing", "2.7% + $0.30", "Reduced card rate on Grow ($105/mo)"],
        ["Shopify Advanced Processing", "2.5% + $0.30", "Lowest standard online card rate"],
        ["3rd-Party Gateway Fee", "+2.0% (Basic)", "Applies if not using Shopify Payments"],
        ["Refund & Chargeback Reserve", "5.0% + $15/dispute", "Recommended reserve for cross-border shipping"]
      ]
    }
  },
  tips: [
    {
      title: "Keep landed COGS under 30% of retail price",
      detail:
        "If AliExpress product plus shipping exceeds 30% of your sale price, paid Meta or TikTok CPAs rarely leave enough margin to scale."
    },
    {
      title: "Use bundles to outrun the $0.30 fixed fee and CPA",
      detail:
        "Raising average order value from $35 to $60 with quantity breaks spreads the same ad click cost and $0.30 fixed fee across higher gross revenue."
    },
    {
      title: "Watch TikTok and AliExpress shipping delays",
      detail:
        "Transit times over 10 days drive 'item not received' chargebacks; budget at least 5% for refunds plus Shopify's $15 dispute fee."
    },
    {
      title: "Upgrade to Shopify Grow around $15k/month",
      detail:
        "Saving 0.20% on card processing offsets the extra monthly subscription cost once store volume crosses roughly $33,000/month—or earlier if app savings apply."
    }
  ],
  faqs: [
    {
      q: "What is break-even ROAS in dropshipping?",
      a: "Break-even ROAS is the minimum Return on Ad Spend needed for an order to earn $0 net profit after COGS, payment processing, and refund reserves. It equals Gross Revenue divided by pre-ad contribution margin."
    },
    {
      q: "Do Shopify Payments fees apply to customer shipping charges?",
      a: "Yes. Card processing fees (such as 2.9% + $0.30 on Basic) and refund percentages are calculated on the total checkout amount collected from the buyer, including shipping."
    },
    {
      q: "Why should I include a 5% refund and dispute buffer?",
      a: "Cross-border dropshipping orders experience higher cancellation, sizing, and transit-delay claims than domestic 3PL brands. Reserving 5% prevents overstating profit when scaling ad spend."
    },
    {
      q: "Are monthly Shopify plan fees or app subscriptions included?",
      a: "This calculator focuses on per-order unit economics and contribution margin. Subtract fixed monthly overhead like your Shopify plan ($39–$399/mo) and apps from total monthly net profit."
    }
  ],
  testCases: [
    {
      name: "Standard $49.99 Shopify Basic order",
      inputs: {
        salePrice: 49.99,
        shippingCharged: 0,
        supplierCost: 11.5,
        supplierShipping: 4.5,
        adCpa: 16.0,
        shopifyPlan: "basic",
        refundReservePct: 5,
        includeChargebackBuffer: false
      },
      expected: { kpiId: "netProfit", approx: 13.74, tolerance: 0.05 }
    },
    {
      name: "Scaled $34.99 order with 3rd-party gateway and dispute buffer",
      inputs: {
        salePrice: 34.99,
        shippingCharged: 4.99,
        supplierCost: 10.0,
        supplierShipping: 5.0,
        adCpa: 18.0,
        shopifyPlan: "third_party_basic",
        refundReservePct: 6,
        includeChargebackBuffer: true
      },
      expected: { kpiId: "netProfit", approx: 2.1, tolerance: 0.05 }
    },
    {
      name: "Higher AOV $69 order on Shopify Grow",
      inputs: {
        salePrice: 69.0,
        shippingCharged: 0,
        supplierCost: 14.0,
        supplierShipping: 5.0,
        adCpa: 20.0,
        shopifyPlan: "grow",
        refundReservePct: 5,
        includeChargebackBuffer: false
      },
      expected: { kpiId: "netProfit", approx: 24.39, tolerance: 0.05 }
    }
  ]
};

export function compute(values) {
  const salePrice = Math.max(0, Number(values.salePrice) || 0);
  const shippingCharged = Math.max(0, Number(values.shippingCharged) || 0);
  const grossRevenue = salePrice + shippingCharged;

  const supplierCost = Math.max(0, Number(values.supplierCost) || 0);
  const supplierShipping = Math.max(0, Number(values.supplierShipping) || 0);
  const totalCogs = supplierCost + supplierShipping;

  const adCpa = Math.max(0, Number(values.adCpa) || 0);
  const refundReservePct = Math.min(50, Math.max(0, Number(values.refundReservePct) || 0));
  const plan = String(values.shopifyPlan || "basic");

  let cardRate = 0.029;
  let thirdPartyRate = 0;
  if (plan === "grow") {
    cardRate = 0.027;
  } else if (plan === "advanced") {
    cardRate = 0.025;
  } else if (plan === "third_party_basic") {
    cardRate = 0.029;
    thirdPartyRate = 0.02;
  }

  const processingFee = grossRevenue > 0 ? grossRevenue * cardRate + 0.3 : 0;
  const gatewayFee = grossRevenue > 0 ? grossRevenue * thirdPartyRate : 0;
  const totalProcessing = processingFee + gatewayFee;

  const refundBuffer = grossRevenue * (refundReservePct / 100);
  const chargebackBuffer = grossRevenue > 0 && Boolean(values.includeChargebackBuffer) ? 15 * 0.015 : 0;
  const totalRiskBuffer = refundBuffer + chargebackBuffer;

  const contributionBeforeAds = grossRevenue - totalCogs - totalProcessing - totalRiskBuffer;
  const netProfit = contributionBeforeAds - adCpa;
  const netMargin = grossRevenue > 0 ? (netProfit / grossRevenue) * 100 : 0;
  const breakEvenRoas = contributionBeforeAds > 0 ? grossRevenue / contributionBeforeAds : 0;
  const actualRoas = adCpa > 0 && grossRevenue > 0 ? grossRevenue / adCpa : 0;

  const denom = grossRevenue > 0 ? grossRevenue : 1;

  let tone = "bad";
  let title = "Unprofitable at this CPA";
  let detail =
    "Your current ad CPA and costs exceed gross order revenue. Lower CPA, raise AOV, or cut supplier shipping.";

  if (netMargin >= 20) {
    tone = "good";
    title = "Healthy dropshipping margin";
    detail =
      "Net margin is " +
      netMargin.toFixed(1) +
      "% after ads and buffers, with a break-even ROAS of " +
      breakEvenRoas.toFixed(2) +
      "x.";
  } else if (netProfit > 0) {
    tone = "warn";
    title = "Thin margin — vulnerable to CPA spikes";
    detail =
      "Net margin is " +
      netMargin.toFixed(1) +
      "%. Keep ROAS above " +
      breakEvenRoas.toFixed(2) +
      "x to avoid losing money as ad CPMs fluctuate.";
  }

  return {
    kpis: [
      { id: "netProfit", label: "Net Profit / Order", value: netProfit, format: "currency", highlight: true },
      { id: "netMargin", label: "Net Margin", value: netMargin, format: "percent" },
      { id: "breakEvenRoas", label: "Break-Even ROAS", value: breakEvenRoas, format: "number" },
      { id: "actualRoas", label: "Current ROAS", value: actualRoas, format: "number" },
      {
        id: "maxCpa",
        label: "Max Break-Even CPA",
        value: Math.max(0, contributionBeforeAds),
        format: "currency"
      }
    ],
    breakdown: [
      {
        label: "Net Profit",
        amount: Math.max(0, netProfit),
        share: Math.max(0, (netProfit / denom) * 100),
        colorKey: "net"
      },
      {
        label: "Ad Spend (CPA)",
        amount: adCpa,
        share: (adCpa / denom) * 100,
        colorKey: "fee"
      },
      {
        label: "Shopify Processing & Gateway",
        amount: totalProcessing,
        share: (totalProcessing / denom) * 100,
        colorKey: "processing"
      },
      {
        label: "Refund & Dispute Buffer",
        amount: totalRiskBuffer,
        share: (totalRiskBuffer / denom) * 100,
        colorKey: "tax"
      },
      {
        label: "Supplier COGS & Shipping",
        amount: totalCogs,
        share: (totalCogs / denom) * 100,
        colorKey: "cost"
      }
    ],
    verdict: {
      tone,
      title,
      detail
    }
  };
}
