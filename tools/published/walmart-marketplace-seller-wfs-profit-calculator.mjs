export const meta = {
  slug: "walmart-marketplace-seller-wfs-profit-calculator",
  category: "ecommerce",
  shortTitle: "Walmart & WFS Profit Calculator",
  title: "Walmart Marketplace & WFS Profit Calculator (2026)",
  metaDescription: "Calculate 2026 Walmart Marketplace referral fees, WFS fulfillment and storage rates, Sponsored Search ad spend, and net unit margin.",
  heroSubtitle: "Estimate true per-unit profit on Walmart.com after tiered category referral fees, WFS pick-and-pack rates, storage, and ad spend.",
  badge: "2026 US Rates",
  updatedAt: "2026-12-21",
  queuedOrder: 24,
  inputs: [
    {
      id: "salePrice",
      label: "Item Sale Price",
      type: "number",
      defaultValue: 34.99,
      min: 0,
      step: 0.01,
      prefix: "$",
      help: "Customer checkout price before sales tax."
    },
    {
      id: "buyerShipping",
      label: "Buyer-Paid Shipping",
      type: "number",
      defaultValue: 0,
      min: 0,
      step: 0.01,
      prefix: "$",
      help: "Walmart includes buyer shipping in the referral fee base."
    },
    {
      id: "categoryTier",
      label: "Walmart Category Fee Tier",
      type: "select",
      defaultValue: "home_15",
      options: [
        { value: "home_15", label: "Home, Kitchen, Toys & General (15%)" },
        { value: "apparel_tiered", label: "Apparel & Accessories (5% / 10% / 15%)" },
        { value: "beauty_baby_tiered", label: "Beauty, Health & Baby (8% <= $10, 15% > $10)" },
        { value: "grocery_tiered", label: "Grocery (8% <= $15, 15% > $15)" },
        { value: "electronics_8", label: "Consumer Electronics & Camera (8%)" },
        { value: "electronics_acc_split", label: "Electronics Accessories (15% <= $100, 8% over)" },
        { value: "automotive_12", label: "Automotive, Power Tools & Industrial (12%)" },
        { value: "furniture_split", label: "Furniture (15% <= $200, 10% over)" },
        { value: "jewelry_split", label: "Jewelry & Precious Metals (20% <= $250, 5% over)" }
      ]
    },
    {
      id: "fulfillmentMode",
      label: "Fulfillment Method",
      type: "select",
      defaultValue: "wfs",
      options: [
        { value: "wfs", label: "Walmart Fulfillment Services (WFS)" },
        { value: "sfm", label: "Seller-Fulfilled (Self-Ship / 3PL)" }
      ]
    },
    {
      id: "shippingWeightLb",
      label: "Unit Shipping Weight",
      type: "number",
      defaultValue: 1.5,
      min: 0.1,
      max: 150,
      step: 0.1,
      suffix: "lb",
      help: "Billable weight (greater of actual or dimensional weight) for WFS tiers."
    },
    {
      id: "cubicFeet",
      label: "Packaged Volume (WFS)",
      type: "number",
      defaultValue: 0.12,
      min: 0,
      max: 50,
      step: 0.01,
      suffix: "cu ft",
      help: "Length x Width x Height in inches divided by 1,728."
    },
    {
      id: "monthsInStorage",
      label: "Avg. WFS Storage Duration",
      type: "number",
      defaultValue: 1,
      min: 0,
      max: 24,
      step: 0.5,
      suffix: "mo"
    },
    {
      id: "peakSeason",
      label: "Q4 Peak Storage Season (Oct–Dec)",
      type: "checkbox",
      defaultValue: false,
      help: "Adds $1.70/cu ft/mo on WFS inventory stored over 30 days in Q4."
    },
    {
      id: "cogs",
      label: "Product Landed Cost (COGS)",
      type: "number",
      defaultValue: 9.5,
      min: 0,
      step: 0.01,
      prefix: "$"
    },
    {
      id: "selfShipCost",
      label: "Inbound / Self-Ship Freight",
      type: "number",
      defaultValue: 0.85,
      min: 0,
      step: 0.01,
      prefix: "$",
      help: "Per-unit inbound freight to WFS, or full outbound shipping if Seller-Fulfilled."
    },
    {
      id: "acosPct",
      label: "Walmart Connect Ad Spend",
      type: "number",
      defaultValue: 10,
      min: 0,
      max: 100,
      step: 0.5,
      suffix: "%"
    },
    {
      id: "returnRatePct",
      label: "Return & Refund Buffer",
      type: "number",
      defaultValue: 3,
      min: 0,
      max: 100,
      step: 0.5,
      suffix: "%"
    }
  ],
  howItWorks: {
    summary: "Calculates net unit profit by deducting Walmart's category referral fee (on item price plus buyer shipping), WFS weight-tiered pick-and-pack and monthly cubic-foot storage fees, landed COGS, freight, Sponsored Search ads, and a return allowance.",
    formulaSteps: [
      "Total Sales Price = Item Sale Price + Buyer-Paid Shipping",
      "Referral Fee = Total Sales Price × Category Rate (with tiered thresholds for Apparel, Beauty, Grocery, Accessories, Furniture, and Jewelry)",
      "WFS Fulfillment Fee = Weight-tier base ($3.45 <= 1 lb, $4.95 <= 2 lb, $5.45 <= 3 lb, $5.75 + $0.40/lb over 4 lb) + $1.00 if item price < $10",
      "WFS Storage Fee = Volume (cu ft) × ($0.80/mo base + $1.70/mo Q4 peak surcharge after 30 days + $6.20/mo aged surcharge after 12 months)",
      "Net Profit = Total Sales Price - Referral Fee - WFS Fees - COGS - Inbound/Self-Ship - Ad Spend - Return Buffer"
    ],
    feeTable: {
      headers: ["Fee Component", "2026 US Rate", "Applies To"],
      rows: [
        ["Apparel Referral Fee", "5% (<= $15) / 10% ($15.01–$20) / 15% (> $20)", "Total sales price"],
        ["Beauty, Health & Baby", "8% (<= $10) / 15% (> $10)", "Total sales price"],
        ["Electronics / Appliances", "8% flat (15% <= $100, 8% over for Accessories)", "Total sales price"],
        ["Home, Toys & General", "15% flat (12% Auto & Industrial)", "Total sales price"],
        ["WFS Fulfillment (1–3 lb)", "$3.45 (<= 1 lb) / $4.95 (<= 2 lb) / $5.45 (<= 3 lb)", "Per shipped WFS unit (+$1 if < $10)"],
        ["WFS Fulfillment (4+ lb)", "$5.75 base + $0.40 per lb over 4 lb", "Per shipped WFS unit"],
        ["WFS Storage (Jan–Sep / Q4)", "$0.80/cu ft/mo (+$1.70/cu ft/mo Q4 > 30 days)", "Monthly cubic volume ($7.00 > 12 mo)"]
      ]
    }
  },
  tips: [
    {
      title: "Clear the $35 Free-Shipping Threshold",
      detail: "WFS orders under $35 can carry buyer shipping charges or lower conversion, and items under $10 incur a $1.00 WFS low-price fee. Bundling multipacks above $20–$35 lowers per-unit fulfillment drag."
    },
    {
      title: "Optimize Apparel & Beauty Price Breaks",
      detail: "Pricing an Apparel SKU at $15.00 instead of $15.50 drops the Walmart referral fee from 10% to 5%. Beauty, Health, and Baby items at $10.00 or less qualify for 8% instead of 15%."
    },
    {
      title: "Stage Q4 Inventory Close to 30 Days of Supply",
      detail: "During October through December, WFS storage rises by $1.70/cu ft/mo on units stored past 30 days. Replenish in smaller, frequent inbound shipments to avoid peak storage surcharges."
    },
    {
      title: "Watch Dimensional Weight on Bulky Packaging",
      detail: "WFS bills on the greater of actual or dimensional weight. Trimming wasted air in polybags or cartons can move a SKU from the $5.75+ 4 lb tier down to the $4.95 2 lb tier."
    }
  ],
  faqs: [
    {
      q: "Does Walmart Marketplace charge a monthly subscription fee?",
      a: "No. Walmart Marketplace charges $0 in monthly subscription or setup fees. Sellers pay only the category referral fee on completed sales plus optional WFS fulfillment, storage, and Sponsored Search ad costs."
    },
    {
      q: "Is Walmart's referral fee calculated on item price or item plus shipping?",
      a: "Walmart calculates referral fees on the total sales price paid by the buyer, including item price, buyer-paid shipping, and gift-wrap charges, excluding sales tax."
    },
    {
      q: "How do WFS storage rates change in Q4 and for aged inventory?",
      a: "Off-peak storage (January–September) is $0.80 per cubic foot per month. From October through December, inventory stored longer than 30 days incurs an additional $1.70/cu ft/mo, and items stored past 12 months jump to $7.00/cu ft/mo."
    },
    {
      q: "When does Seller-Fulfilled beat WFS on profit?",
      a: "Seller-Fulfilled can save money on heavy, oversized, or slow-moving SKUs that would trigger high WFS dimensional weight or peak storage charges, though WFS often lifts conversion via the TwoDay/Walmart+ badge."
    }
  ],
  testCases: [
    {
      name: "Standard $34.99 Home WFS order (1.5 lb)",
      inputs: {
        salePrice: 34.99,
        buyerShipping: 0,
        categoryTier: "home_15",
        fulfillmentMode: "wfs",
        shippingWeightLb: 1.5,
        cubicFeet: 0.12,
        monthsInStorage: 1,
        peakSeason: false,
        cogs: 9.5,
        selfShipCost: 0.85,
        acosPct: 10,
        returnRatePct: 3
      },
      expected: { kpiId: "netProfit", approx: 9.8, tolerance: 0.05 }
    },
    {
      name: "Tiered $14 Apparel WFS order (0.5 lb, 5% fee)",
      inputs: {
        salePrice: 14,
        buyerShipping: 0,
        categoryTier: "apparel_tiered",
        fulfillmentMode: "wfs",
        shippingWeightLb: 0.5,
        cubicFeet: 0.05,
        monthsInStorage: 1,
        peakSeason: false,
        cogs: 4,
        selfShipCost: 0.5,
        acosPct: 10,
        returnRatePct: 5
      },
      expected: { kpiId: "netProfit", approx: 3.21, tolerance: 0.05 }
    },
    {
      name: "Split-tier $150 Electronics Accessory (Seller-Fulfilled)",
      inputs: {
        salePrice: 150,
        buyerShipping: 0,
        categoryTier: "electronics_acc_split",
        fulfillmentMode: "sfm",
        shippingWeightLb: 2,
        cubicFeet: 0.2,
        monthsInStorage: 1,
        peakSeason: false,
        cogs: 65,
        selfShipCost: 8.5,
        acosPct: 8,
        returnRatePct: 2
      },
      expected: { kpiId: "netProfit", approx: 42.5, tolerance: 0.05 }
    }
  ]
};

export function compute(values) {
  const salePrice = Math.max(0, Number(values.salePrice) || 0);
  const buyerShipping = Math.max(0, Number(values.buyerShipping) || 0);
  const categoryTier = String(values.categoryTier || "home_15");
  const fulfillmentMode = String(values.fulfillmentMode || "wfs");
  const weight = Math.max(0.1, Number(values.shippingWeightLb) || 1);
  const cubicFeet = Math.max(0, Number(values.cubicFeet) || 0);
  const monthsInStorage = Math.max(0, Number(values.monthsInStorage) || 0);
  const peakSeason = Boolean(values.peakSeason);
  const cogs = Math.max(0, Number(values.cogs) || 0);
  const selfShipCost = Math.max(0, Number(values.selfShipCost) || 0);
  const acosPct = Math.max(0, Math.min(100, Number(values.acosPct) || 0));
  const returnRatePct = Math.max(0, Math.min(100, Number(values.returnRatePct) || 0));

  const grossPrice = salePrice + buyerShipping;

  let referralFee = 0;
  if (grossPrice > 0) {
    if (categoryTier === "apparel_tiered") {
      const rate = grossPrice <= 15 ? 0.05 : grossPrice <= 20 ? 0.10 : 0.15;
      referralFee = grossPrice * rate;
    } else if (categoryTier === "beauty_baby_tiered") {
      referralFee = grossPrice * (grossPrice <= 10 ? 0.08 : 0.15);
    } else if (categoryTier === "grocery_tiered") {
      referralFee = grossPrice * (grossPrice <= 15 ? 0.08 : 0.15);
    } else if (categoryTier === "electronics_8") {
      referralFee = grossPrice * 0.08;
    } else if (categoryTier === "electronics_acc_split") {
      referralFee = Math.min(grossPrice, 100) * 0.15 + Math.max(0, grossPrice - 100) * 0.08;
    } else if (categoryTier === "automotive_12") {
      referralFee = grossPrice * 0.12;
    } else if (categoryTier === "furniture_split") {
      referralFee = Math.min(grossPrice, 200) * 0.15 + Math.max(0, grossPrice - 200) * 0.10;
    } else if (categoryTier === "jewelry_split") {
      referralFee = Math.min(grossPrice, 250) * 0.20 + Math.max(0, grossPrice - 250) * 0.05;
    } else {
      referralFee = grossPrice * 0.15;
    }
  }

  let wfsFulfillmentFee = 0;
  let storageFee = 0;
  if (fulfillmentMode === "wfs" && grossPrice > 0) {
    if (weight <= 1) {
      wfsFulfillmentFee = 3.45;
    } else if (weight <= 2) {
      wfsFulfillmentFee = 4.95;
    } else if (weight <= 3) {
      wfsFulfillmentFee = 5.45;
    } else {
      const billableLb = Math.ceil(weight);
      wfsFulfillmentFee = 5.75 + Math.max(0, billableLb - 4) * 0.40;
    }
    if (salePrice > 0 && salePrice < 10) {
      wfsFulfillmentFee += 1.00;
    }

    const baseStorage = cubicFeet * monthsInStorage * 0.80;
    const peakSurcharge = peakSeason && monthsInStorage > 1 ? cubicFeet * (monthsInStorage - 1) * 1.70 : 0;
    const agedSurcharge = monthsInStorage > 12 ? cubicFeet * (monthsInStorage - 12) * 6.20 : 0;
    storageFee = baseStorage + peakSurcharge + agedSurcharge;
  }

  const adSpend = salePrice * (acosPct / 100);
  const returnCost = grossPrice * (returnRatePct / 100);

  const totalWalmartFees = referralFee + wfsFulfillmentFee + storageFee;
  const totalUnitCosts = cogs + selfShipCost + adSpend + returnCost;
  const netProfit = grossPrice - totalWalmartFees - totalUnitCosts;

  const netMargin = grossPrice > 0 ? (netProfit / grossPrice) * 100 : 0;
  const roi = cogs > 0 ? (netProfit / cogs) * 100 : 0;
  const denom = grossPrice > 0 ? grossPrice : 1;

  let tone = "bad";
  let title = "Unprofitable unit economics";
  if (netMargin >= 20) {
    tone = "good";
    title = "Healthy Walmart unit margin";
  } else if (netMargin > 0) {
    tone = "warn";
    title = "Thin margin — watch ads & returns";
  }

  return {
    kpis: [
      { id: "netProfit", label: "Net Profit", value: netProfit, format: "currency", highlight: true },
      { id: "netMargin", label: "Net Margin", value: netMargin, format: "percent" },
      { id: "totalWalmartFees", label: "Walmart & WFS Fees", value: totalWalmartFees, format: "currency" },
      { id: "roi", label: "ROI on COGS", value: roi, format: "percent" }
    ],
    breakdown: [
      { label: "Net Profit", amount: Math.max(0, netProfit), share: Math.max(0, (netProfit / denom) * 100), colorKey: "net" },
      { label: "Referral Fee", amount: referralFee, share: (referralFee / denom) * 100, colorKey: "fee" },
      { label: "WFS Fulfillment & Storage", amount: wfsFulfillmentFee + storageFee, share: ((wfsFulfillmentFee + storageFee) / denom) * 100, colorKey: "processing" },
      { label: "COGS, Freight, Ads & Returns", amount: totalUnitCosts, share: (totalUnitCosts / denom) * 100, colorKey: "cost" }
    ],
    verdict: {
      tone: tone,
      title: title,
      detail: "Net profit is $" + netProfit.toFixed(2) + " per unit (" + netMargin.toFixed(1) + "% margin) after $" + totalWalmartFees.toFixed(2) + " in Walmart & WFS fees."
    }
  };
}
