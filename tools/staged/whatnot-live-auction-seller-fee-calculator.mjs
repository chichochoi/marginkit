export const meta = {
  slug: "whatnot-live-auction-seller-fee-calculator",
  category: "ecommerce",
  shortTitle: "Whatnot Seller Fee Calculator",
  title: "Whatnot Seller Fee & Live Profit Calculator (2026)",
  metaDescription: "Calculate 2026 Whatnot seller fees (8% standard or 4% coins), 2.9% + $0.30 processing on item, shipping, and tax, plus net profit margin per auction.",
  heroSubtitle: "Estimate true take-home payout after Whatnot commission, full-order payment processing, COGS, and shipping supplies.",
  badge: "2026 US Rates",
  updatedAt: "2026-12-12",
  queuedOrder: 22,
  inputs: [
    {
      id: "salePrice",
      label: "Item Sale / Winning Bid Price",
      type: "number",
      defaultValue: 50,
      min: 0,
      step: 0.01,
      prefix: "$",
      help: "Final hammer price or Buy It Now item price before buyer shipping and tax."
    },
    {
      id: "feeTier",
      label: "Category Commission Tier",
      type: "select",
      defaultValue: "standard_8",
      options: [
        { value: "standard_8", label: "Standard Categories (8% Commission)" },
        { value: "coins_4", label: "Coins & Money / Bullion (4% Commission)" }
      ],
      help: "Whatnot charges 8% on most categories and 4% on Coins & Money."
    },
    {
      id: "buyerShipping",
      label: "Buyer-Paid Shipping",
      type: "number",
      defaultValue: 5.5,
      min: 0,
      step: 0.01,
      prefix: "$",
      help: "Shipping charge paid by the buyer; included in the 2.9% processing fee base."
    },
    {
      id: "salesTaxRate",
      label: "Estimated Buyer Sales Tax",
      type: "number",
      defaultValue: 7,
      min: 0,
      max: 20,
      step: 0.1,
      suffix: "%",
      help: "Whatnot collects and remits state tax, but charges 2.9% processing on the taxed total."
    },
    {
      id: "itemCost",
      label: "Inventory Cost (COGS)",
      type: "number",
      defaultValue: 18,
      min: 0,
      step: 0.01,
      prefix: "$",
      help: "What you paid for the item, break spot, or wholesale lot unit."
    },
    {
      id: "packagingCost",
      label: "Supplies & Seller Shipping Subsidy",
      type: "number",
      defaultValue: 1.5,
      min: 0,
      step: 0.01,
      prefix: "$",
      help: "Top loaders, bubble mailers, tape, and any seller-paid shipping discount or insurance."
    },
    {
      id: "capOver1500",
      label: "Apply $1,500 single-item commission cap (0% above $1,500)",
      type: "checkbox",
      defaultValue: true,
      help: "Eligible categories (TCG, Sports Singles, Comics, Toys, Coins, Jewelry, Bags) pay 0% commission on the portion above $1,500."
    }
  ],
  howItWorks: {
    summary: "Splits Whatnot's two separate fee bases: category commission applies only to the item sale price (capped at $1,500 when eligible), while the 2.9% + $0.30 payment processing fee applies to item price plus buyer-paid shipping and collected sales tax.",
    formulaSteps: [
      "Commissionable Price = min(Sale Price, $1,500) if $1,500 cap applies, otherwise full Sale Price",
      "Whatnot Commission = Commissionable Price × (8% Standard or 4% Coins & Money)",
      "Processing Base = Sale Price + Buyer Shipping + ((Sale Price + Buyer Shipping) × Sales Tax %)",
      "Payment Processing Fee = (Processing Base × 2.9%) + $0.30",
      "Net Profit = Sale Price - Whatnot Commission - Payment Processing Fee - COGS - Supplies"
    ],
    feeTable: {
      headers: ["Fee Component", "2026 US Rate", "Calculation Base"],
      rows: [
        ["Standard Commission", "8.0%", "Item sale price only (0% above $1,500 in eligible categories)"],
        ["Coins & Money Commission", "4.0%", "Item sale price only (0% above $1,500)"],
        ["Payment Processing", "2.9% + $0.30", "Item sale price + buyer shipping + sales tax"],
        ["Sales Tax Remittance", "State rate (pass-through)", "Collected & remitted by Whatnot as marketplace facilitator"]
      ]
    }
  },
  tips: [
    {
      title: "Watch the $0.30 + shipping processing drag on $1–$5 starts",
      detail: "Because the 2.9% + $0.30 processing fee hits buyer shipping and sales tax too, a $3 auction win with $5 shipping and tax loses roughly $0.79 (over 26%) to fees before COGS."
    },
    {
      title: "Use bundled shipping weights to cut per-order $0.30 fees",
      detail: "Encouraging buyers to bundle multiple wins in a single show combines orders and reduces the $0.30 per-transaction processing hit across your stream."
    },
    {
      title: "Verify category eligibility for the $1,500 commission cap",
      detail: "Listing high-end cards under Sports Singles (not breaks) or Coins & Money triggers 0% Whatnot commission above $1,500, though 2.9% processing still applies to the full ticket."
    },
    {
      title: "Price giveaway and mailer supplies into unit COGS",
      detail: "Top loaders, rigid mailers, thermal labels, and giveaway items eaten out of show revenue can erase 5–10% of gross margin if not tracked per shipped package."
    }
  ],
  faqs: [
    {
      q: "Does Whatnot charge its 8% commission on shipping and sales tax?",
      a: "No. Whatnot's 8% (or 4% for Coins & Money) platform commission applies strictly to the item sale price. However, the 2.9% + $0.30 payment processing fee applies to the total order amount including buyer-paid shipping and sales tax."
    },
    {
      q: "How does the Whatnot $1,500 commission cap work in 2026?",
      a: "For eligible single-item listings—including Coins & Money, TCG, Sports Singles, Comics & Anime, Toys & Hobbies, Bags & Accessories, and Jewelry & Watches—Whatnot charges 0% commission on the portion of a single item's price above $1,500. Standard 2.9% + $0.30 processing still applies to the entire order."
    },
    {
      q: "Why does buyer sales tax lower my payout if Whatnot remits it?",
      a: "Whatnot collects and remits state sales tax directly as a marketplace facilitator, so you never receive that tax cash—but the card processor still charges 2.9% on the gross charge including tax, which reduces your net payout."
    },
    {
      q: "What commission rate applies to Coins & Bullion on Whatnot?",
      a: "The Coins & Money category carries a reduced 4% base commission rate (half the standard 8% rate), plus the 0% commission promotion on the portion of a single order over $1,500."
    }
  ],
  testCases: [
    {
      name: "Standard $50 live auction with shipping and 8% tax",
      inputs: {
        salePrice: 50,
        feeTier: "standard_8",
        buyerShipping: 5,
        salesTaxRate: 8,
        itemCost: 20,
        packagingCost: 1.5,
        capOver1500: true
      },
      expected: { kpiId: "netProfit", approx: 22.48, tolerance: 0.05 }
    },
    {
      name: "High-value $2,000 coin sale with $1,500 commission cap",
      inputs: {
        salePrice: 2000,
        feeTier: "coins_4",
        buyerShipping: 12,
        salesTaxRate: 0,
        itemCost: 1750,
        packagingCost: 5,
        capOver1500: true
      },
      expected: { kpiId: "netProfit", approx: 126.35, tolerance: 0.05 }
    },
    {
      name: "Low-ticket $8 auction item",
      inputs: {
        salePrice: 8,
        feeTier: "standard_8",
        buyerShipping: 4.5,
        salesTaxRate: 7,
        itemCost: 4,
        packagingCost: 0.75,
        capOver1500: true
      },
      expected: { kpiId: "netProfit", approx: 1.92, tolerance: 0.05 }
    }
  ]
};

export function compute(values) {
  const salePrice = Math.max(0, Number(values.salePrice) || 0);
  const buyerShipping = Math.max(0, Number(values.buyerShipping) || 0);
  const salesTaxRate = Math.max(0, Math.min(20, Number(values.salesTaxRate) || 0));
  const itemCost = Math.max(0, Number(values.itemCost) || 0);
  const packagingCost = Math.max(0, Number(values.packagingCost) || 0);
  const feeTier = values.feeTier === "coins_4" ? "coins_4" : "standard_8";
  const capOver1500 = values.capOver1500 === undefined ? true : Boolean(values.capOver1500);

  const commissionRate = feeTier === "coins_4" ? 0.04 : 0.08;
  const commissionablePrice = capOver1500 ? Math.min(salePrice, 1500) : salePrice;
  const commissionFee = salePrice > 0 ? commissionablePrice * commissionRate : 0;

  const estimatedSalesTax = salePrice > 0 ? (salePrice + buyerShipping) * (salesTaxRate / 100) : 0;
  const processingBase = salePrice > 0 ? salePrice + buyerShipping + estimatedSalesTax : 0;
  const processingFee = salePrice > 0 ? processingBase * 0.029 + 0.30 : 0;

  const totalFees = commissionFee + processingFee;
  const netPayout = salePrice - totalFees;
  const totalCosts = itemCost + packagingCost;
  const netProfit = netPayout - totalCosts;

  const netMargin = salePrice > 0 ? (netProfit / salePrice) * 100 : 0;
  const effectiveFeeRate = salePrice > 0 ? (totalFees / salePrice) * 100 : 0;
  const denom = salePrice > 0 ? salePrice : 1;

  let tone = "bad";
  let title = "Negative auction margin";
  if (netMargin >= 20) {
    tone = "good";
    title = "Healthy Whatnot margin";
  } else if (netMargin > 0) {
    tone = "warn";
    title = "Thin live-selling margin";
  }

  return {
    kpis: [
      { id: "netProfit", label: "Net Profit", value: netProfit, format: "currency", highlight: true },
      { id: "netMargin", label: "Net Margin", value: netMargin, format: "percent" },
      { id: "totalFees", label: "Total Whatnot Fees", value: totalFees, format: "currency" },
      { id: "effectiveFeeRate", label: "Effective Fee Rate", value: effectiveFeeRate, format: "percent" }
    ],
    breakdown: [
      { label: "Net Profit", amount: Math.max(0, netProfit), share: Math.max(0, (netProfit / denom) * 100), colorKey: "net" },
      { label: "Whatnot Commission", amount: commissionFee, share: (commissionFee / denom) * 100, colorKey: "fee" },
      { label: "Processing (2.9% + $0.30)", amount: processingFee, share: (processingFee / denom) * 100, colorKey: "processing" },
      { label: "COGS & Supplies", amount: totalCosts, share: (totalCosts / denom) * 100, colorKey: "cost" }
    ],
    verdict: {
      tone: tone,
      title: title,
      detail:
        "You keep $" +
        netPayout.toFixed(2) +
        " after $" +
        totalFees.toFixed(2) +
        " in Whatnot fees (" +
        effectiveFeeRate.toFixed(1) +
        "% of hammer price) and net $" +
        netProfit.toFixed(2) +
        " (" +
        netMargin.toFixed(1) +
        "% margin)."
    }
  };
}
