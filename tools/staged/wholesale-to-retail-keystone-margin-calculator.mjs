export const meta = {
  slug: "wholesale-to-retail-keystone-margin-calculator",
  category: "ecommerce",
  shortTitle: "Wholesale & Keystone Margin",
  title: "Wholesale vs. Retail Keystone Margin & Markup Calculator",
  metaDescription:
    "Convert landed unit cost into wholesale price, keystone MSRP, distributor discounts, gross margin %, and markup % with our 2026 US retail pricing calculator.",
  heroSubtitle:
    "Calculate wholesale price, keystone MSRP, distributor net price, and true gross margin from your landed unit cost.",
  badge: "2026 US Rates",
  updatedAt: "2026-12-24",
  queuedOrder: 32,
  inputs: [
    {
      id: "landedCost",
      label: "Landed Unit Cost (COGS + Freight)",
      type: "number",
      defaultValue: 12,
      min: 0.01,
      step: 0.01,
      prefix: "$",
      help: "All-in per-unit cost including manufacturing, inbound freight, tariffs, and packaging."
    },
    {
      id: "wholesaleMarginTarget",
      label: "Target Brand Wholesale Margin",
      type: "number",
      defaultValue: 50,
      min: 0,
      max: 95,
      step: 0.5,
      suffix: "%",
      help: "Gross margin kept on direct wholesale orders (50% wholesale margin equals a 2.0x markup on cost)."
    },
    {
      id: "retailMultiplier",
      label: "Retail MSRP Pricing Rule",
      type: "select",
      defaultValue: "2.0",
      options: [
        { value: "2.0", label: "Standard Keystone (2.0x Wholesale / 50% Retail Margin)" },
        { value: "2.2", label: "Specialty & Boutique (2.2x Wholesale / 54.5% Margin)" },
        { value: "2.5", label: "High-Margin Retail (2.5x Wholesale / 60% Margin)" },
        { value: "1.8", label: "Competitive Wholesale (1.8x Wholesale / 44.4% Margin)" }
      ]
    },
    {
      id: "distributorDiscountPct",
      label: "Distributor Discount off Wholesale",
      type: "number",
      defaultValue: 20,
      min: 0,
      max: 60,
      step: 0.5,
      suffix: "%",
      help: "Extra trade discount given to a regional distributor or broker (set to 0% if selling direct to retailers)."
    }
  ],
  howItWorks: {
    summary:
      "Derives your wholesale list price from landed unit cost and target wholesale margin, applies a distributor trade discount if used, and scales to suggested retail price (MSRP) using a keystone multiplier.",
    formulaSteps: [
      "Wholesale List Price = Landed Unit Cost / (1 - Target Wholesale Margin %)",
      "Distributor Net Price = Wholesale List Price × (1 - Distributor Discount %)",
      "MSRP (Retail Price) = Wholesale List Price × Retail Multiplier (e.g., 2.0x for Keystone)",
      "Brand Margin via Distributor = (Distributor Net Price - Landed Cost) / Distributor Net Price",
      "Wholesale Markup % = ((Wholesale List Price - Landed Cost) / Landed Cost) × 100"
    ],
    feeTable: {
      headers: ["Channel Tier", "Typical Multiplier", "Target Gross Margin", "Notes"],
      rows: [
        ["Brand Direct Wholesale", "2.0x Landed Cost", "50.0%+", "Covers warehouse, sales reps, and terms"],
        ["Distributor / Broker", "15%–25% off Wholesale", "33%–41% Brand Net", "Distributor marks up to reach retail wholesale"],
        ["Keystone Retail (MSRP)", "2.0x Wholesale Price", "50.0% Retailer", "Standard US apparel, gift, and home goods rule"],
        ["High-Margin Retail", "2.2x–2.5x Wholesale", "54.5%–60.0% Retailer", "Common in beauty, grocery, and specialty retail"]
      ]
    }
  },
  tips: [
    {
      title: "Never confuse markup with margin",
      detail:
        "A 100% markup on a $12 unit yields a $24 wholesale price, which is a 50% gross margin—not 100%. Always quote channel partners using margin."
    },
    {
      title: "Build distributor discounts in early",
      detail:
        "If you plan to enter regional distributors taking 20% off wholesale, price your initial wholesale margin at 55%+ so your brand keeps at least 40%."
    },
    {
      title: "Include tariffs and inbound freight in COGS",
      detail:
        "Use true landed cost rather than factory ex-works cost so freight spikes and customs duties do not quietly erase your wholesale profit."
    },
    {
      title: "Protect your MSRP across DTC and retail",
      detail:
        "Keep your own Shopify or Amazon price at or near MSRP so brick-and-mortar retailers can maintain their full keystone margin without price undercutting."
    }
  ],
  faqs: [
    {
      q: "What is keystone pricing in US retail?",
      a: "Keystone pricing sets the retail MSRP at exactly 2.0x the wholesale price, giving the retailer a 50% gross margin (100% markup over wholesale cost)."
    },
    {
      q: "How do I calculate wholesale price from landed cost?",
      a: "Divide your landed unit cost by (1 minus your target wholesale margin). For example, a $12 cost at a 50% target margin gives $12 / 0.50 = $24.00 wholesale."
    },
    {
      q: "What gross margin should a brand target before distributors?",
      a: "Most US consumer product brands target 50% to 65% wholesale gross margin so they remain profitable after 15%–25% distributor discounts and trade promotions."
    },
    {
      q: "When should I use 2.2x or 2.5x instead of 2.0x keystone?",
      a: "Specialty beauty, natural grocery, and department stores often require 55% to 60% retail margin (2.2x–2.5x wholesale) to cover shrinkage, staffing, and slotting fees."
    }
  ],
  testCases: [
    {
      name: "Standard $12 landed cost, 50% wholesale margin, 2x keystone, 20% distributor discount",
      inputs: {
        landedCost: 12,
        wholesaleMarginTarget: 50,
        retailMultiplier: "2.0",
        distributorDiscountPct: 20
      },
      expected: { kpiId: "wholesalePrice", approx: 24, tolerance: 0.05 }
    },
    {
      name: "$15 landed cost, 40% wholesale margin, 2.5x retail, 0% distributor discount",
      inputs: {
        landedCost: 15,
        wholesaleMarginTarget: 40,
        retailMultiplier: "2.5",
        distributorDiscountPct: 0
      },
      expected: { kpiId: "msrpPrice", approx: 62.5, tolerance: 0.05 }
    }
  ]
};

export function compute(values) {
  const landedCost = Math.max(0.01, Number(values.landedCost) || 0);
  const targetMarginPct = Math.min(95, Math.max(0, Number(values.wholesaleMarginTarget) || 0));
  const retailMult = Math.max(1, Number(values.retailMultiplier) || 2.0);
  const distDiscountPct = Math.min(60, Math.max(0, Number(values.distributorDiscountPct) || 0));

  const wholesalePrice = landedCost / (1 - targetMarginPct / 100);
  const distributorPrice = wholesalePrice * (1 - distDiscountPct / 100);
  const msrpPrice = wholesalePrice * retailMult;

  const brandWholesaleProfit = wholesalePrice - landedCost;
  const brandDistributorProfit = distributorPrice - landedCost;
  const distributorCut = wholesalePrice - distributorPrice;
  const retailerGrossProfit = msrpPrice - wholesalePrice;

  const wholesaleMarkupPct = ((wholesalePrice - landedCost) / landedCost) * 100;
  const distributorBrandMargin =
    distributorPrice > 0 ? (brandDistributorProfit / distributorPrice) * 100 : 0;
  const retailerGrossMargin = msrpPrice > 0 ? (retailerGrossProfit / msrpPrice) * 100 : 0;

  const denom = msrpPrice > 0 ? msrpPrice : 1;

  let tone = "good";
  let title = "Healthy multi-tier unit economics";
  let detail =
    "Brand keeps " +
    distributorBrandMargin.toFixed(1) +
    "% margin after distributor discount while retailers earn " +
    retailerGrossMargin.toFixed(1) +
    "% at MSRP.";

  if (distributorBrandMargin <= 0) {
    tone = "bad";
    title = "Negative brand margin after distributor discount";
    detail =
      "Distributor net price ($" +
      distributorPrice.toFixed(2) +
      ") is at or below landed cost ($" +
      landedCost.toFixed(2) +
      "). Raise wholesale margin or lower the trade discount.";
  } else if (distributorBrandMargin < 30 || retailerGrossMargin < 45) {
    tone = "warn";
    title = "Tight channel margin";
    detail =
      "Brand nets " +
      distributorBrandMargin.toFixed(1) +
      "% via distributor and retailers earn " +
      retailerGrossMargin.toFixed(1) +
      "% at MSRP. Most US retail buyers look for 50%+ margin.";
  }

  return {
    kpis: [
      { id: "wholesalePrice", label: "Wholesale List Price", value: wholesalePrice, format: "currency", highlight: true },
      { id: "msrpPrice", label: "Suggested Retail (MSRP)", value: msrpPrice, format: "currency" },
      { id: "distributorNetPrice", label: "Distributor Net Price", value: distributorPrice, format: "currency" },
      { id: "distributorBrandMargin", label: "Brand Margin (Post-Discount)", value: distributorBrandMargin, format: "percent" },
      { id: "wholesaleMarkupPct", label: "Wholesale Markup on Cost", value: wholesaleMarkupPct, format: "percent" },
      { id: "retailerGrossMargin", label: "Retailer Margin at MSRP", value: retailerGrossMargin, format: "percent" }
    ],
    breakdown: [
      {
        label: "Landed Unit Cost",
        amount: landedCost,
        share: (landedCost / denom) * 100,
        colorKey: "cost"
      },
      {
        label: "Brand Gross Profit",
        amount: Math.max(0, brandDistributorProfit),
        share: Math.max(0, (brandDistributorProfit / denom) * 100),
        colorKey: "net"
      },
      {
        label: "Distributor Discount",
        amount: Math.max(0, distributorCut),
        share: Math.max(0, (distributorCut / denom) * 100),
        colorKey: "fee"
      },
      {
        label: "Retailer Gross Margin",
        amount: Math.max(0, retailerGrossProfit),
        share: Math.max(0, (retailerGrossProfit / denom) * 100),
        colorKey: "processing"
      }
    ],
    verdict: {
      tone: tone,
      title: title,
      detail: detail
    }
  };
}
