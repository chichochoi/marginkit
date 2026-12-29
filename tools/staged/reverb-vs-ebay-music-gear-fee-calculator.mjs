export const meta = {
  slug: "reverb-vs-ebay-music-gear-fee-calculator",
  category: "ecommerce",
  shortTitle: "Reverb vs. eBay Gear Fees",
  title: "Reverb vs. eBay Music Gear Seller Fee Calculator (2026)",
  metaDescription:
    "Compare 2026 US seller fees, payment processing, and net profit on Reverb vs. eBay for guitars, basses, pedals, amps, and studio gear.",
  heroSubtitle:
    "Compare side-by-side marketplace commissions, processing fees, and net payout for guitars, pedals, amps, and pro audio gear.",
  badge: "2026 US Rates",
  updatedAt: "2026-12-29",
  queuedOrder: 38,
  inputs: [
    {
      id: "salePrice",
      label: "Item Sale Price",
      type: "number",
      defaultValue: 850,
      min: 0,
      step: 1,
      prefix: "$"
    },
    {
      id: "buyerShipping",
      label: "Shipping Charged to Buyer",
      type: "number",
      defaultValue: 45,
      min: 0,
      step: 1,
      prefix: "$"
    },
    {
      id: "salesTaxRate",
      label: "Buyer Sales Tax Rate",
      type: "number",
      defaultValue: 7.5,
      min: 0,
      max: 15,
      step: 0.1,
      suffix: "%",
      help: "Reverb Payments and eBay final value fees apply to sales tax collected at checkout."
    },
    {
      id: "gearCategory",
      label: "eBay Gear Category",
      type: "select",
      defaultValue: "guitars",
      options: [
        { value: "guitars", label: "Guitars & Basses (6.7% eBay tier)" },
        { value: "general", label: "Amps, Pedals, Synths & Other Gear (13.6% / 12.7%)" }
      ]
    },
    {
      id: "reverbTier",
      label: "Reverb Seller Tier",
      type: "select",
      defaultValue: "standard",
      options: [
        { value: "standard", label: "Standard Seller (3.19% + $0.49)" },
        { value: "preferred", label: "Preferred Seller (2.99% + $0.49)" }
      ]
    },
    {
      id: "ebayStore",
      label: "eBay Basic+ Store Subscription",
      type: "checkbox",
      defaultValue: false,
      help: "Drops the eBay 2.35% tier threshold to $2,500 and general gear rate to 12.7%."
    },
    {
      id: "itemCost",
      label: "Gear Cost (COGS)",
      type: "number",
      defaultValue: 450,
      min: 0,
      step: 1,
      prefix: "$"
    },
    {
      id: "actualShippingCost",
      label: "Actual Shipping & Packing Cost",
      type: "number",
      defaultValue: 45,
      min: 0,
      step: 1,
      prefix: "$"
    }
  ],
  howItWorks: {
    summary:
      "Models Reverb's 5% selling fee (capped at $500) plus Reverb Payments processing on the tax-inclusive total against eBay's category-tiered Final Value Fee and per-order charge.",
    formulaSteps: [
      "Gross Collected (Excl. Tax) = Item Sale Price + Buyer-Paid Shipping; Buyer Total = Gross Collected × (1 + Sales Tax Rate / 100).",
      "Reverb Total Fees = min($500, max($0.50, Gross Collected × 5%)) + (Buyer Total × 3.19% or 2.99% + $0.49).",
      "eBay Total Fees = Final Value Fee on Buyer Total (6.7% for Guitars & Basses, or 13.6%/12.7% for other gear up to $7,500 or $2,500 with a Store, then 2.35%) + $0.40 ($0.30 if Buyer Total ≤ $10).",
      "Net Profit = Gross Collected − Platform Total Fees − Gear Cost − Actual Shipping & Packing Cost."
    ],
    feeTable: {
      headers: ["Platform & Fee Component", "2026 US Rate", "Fee Base & Caps"],
      rows: [
        ["Reverb Selling Fee", "5.0%", "Item + buyer shipping ($0.50 min, $500 cap)"],
        ["Reverb Payments (Standard / Preferred)", "3.19% / 2.99% + $0.49", "Full order total including sales tax"],
        ["eBay Guitars & Basses FVF", "6.7% / 2.35% over cap", "Total incl. tax ($7,500 cap, or $2,500 w/ Store)"],
        ["eBay Other Music Gear FVF", "13.6% (12.7% Store) / 2.35%", "Total incl. tax ($7,500 cap, or $2,500 w/ Store)"],
        ["eBay Per-Order Fee", "$0.40 ($0.30 if ≤ $10)", "Flat fee per order"]
      ]
    }
  },
  tips: [
    {
      title: "List guitars on eBay, pedals and amps on Reverb",
      detail:
        "Because eBay discounts Guitars & Basses to 6.7% while charging 13.6% on amps, pedals, and synths, guitars often net more on eBay while non-guitar gear favors Reverb's flat 5% selling fee."
    },
    {
      title: "Double-check eBay subcategory placement",
      detail:
        "Only listings placed strictly under Musical Instruments & Gear > Guitars & Basses get the 6.7% rate; listing a guitar in vintage or pro-audio categories triggers the 13.6% rate."
    },
    {
      title: "Factor sales tax into fee estimates",
      detail:
        "Both Reverb Payments and eBay Final Value Fees apply to buyer sales tax collected at checkout, adding roughly 0.25% to 1.3% of the item price in hidden fee drag."
    },
    {
      title: "Budget extra for insured oversized boxes",
      detail:
        "Guitar boxes frequently cross carrier dimensional-weight thresholds (UPS/FedEx Oversize). Price actual box dimensions and transit insurance before setting buyer shipping."
    }
  ],
  faqs: [
    {
      q: "Is it cheaper to sell a guitar on Reverb or eBay in 2026?",
      a: "In pure fee terms, eBay's 6.7% + $0.40 Guitars & Basses rate is usually lower than Reverb's combined 5% selling fee plus 3.19% + $0.49 Reverb Payments fee, especially above $2,500 with an eBay Store where the excess rate drops to 2.35%."
    },
    {
      q: "Why does Reverb beat eBay for pedals, amps, and synthesizers?",
      a: "Reverb charges its 5% selling fee across all music gear categories, whereas eBay charges 13.6% (12.7% with an eBay Store) on amps, effects pedals, drums, and studio equipment outside Guitars & Basses."
    },
    {
      q: "Does Reverb charge its 5% selling fee on sales tax?",
      a: "No. Reverb's 5% selling fee applies to item price plus buyer-paid shipping (capped at $500), while the 3.19% or 2.99% + $0.49 Reverb Payments fee applies to the full checkout total including sales tax."
    },
    {
      q: "Do I need an eBay Store for the 6.7% guitar fee?",
      a: "No, the 6.7% rate applies to all US sellers in Guitars & Basses. Having a Basic or higher eBay Store lowers the threshold where the 2.35% tier begins from $7,500 down to $2,500."
    }
  ],
  testCases: [
    {
      name: "$850 guitar, standard Reverb vs non-store eBay",
      inputs: {
        salePrice: 850,
        buyerShipping: 45,
        salesTaxRate: 7.5,
        gearCategory: "guitars",
        reverbTier: "standard",
        ebayStore: false,
        itemCost: 450,
        actualShippingCost: 45
      },
      expected: { kpiId: "reverbNetProfit", approx: 324.07, tolerance: 0.05 }
    },
    {
      name: "$250 effects pedal (general gear category)",
      inputs: {
        salePrice: 250,
        buyerShipping: 15,
        salesTaxRate: 8,
        gearCategory: "general",
        reverbTier: "preferred",
        ebayStore: false,
        itemCost: 120,
        actualShippingCost: 15
      },
      expected: { kpiId: "reverbNetProfit", approx: 107.7, tolerance: 0.05 }
    },
    {
      name: "$12,000 vintage guitar (Reverb $500 cap + eBay Store tier)",
      inputs: {
        salePrice: 12000,
        buyerShipping: 150,
        salesTaxRate: 6,
        gearCategory: "guitars",
        reverbTier: "preferred",
        ebayStore: true,
        itemCost: 8000,
        actualShippingCost: 150
      },
      expected: { kpiId: "ebayNetProfit", approx: 3588.19, tolerance: 0.05 }
    }
  ]
};

export function compute(values) {
  const salePrice = Math.max(0, Number(values.salePrice) || 0);
  const buyerShipping = Math.max(0, Number(values.buyerShipping) || 0);
  const salesTaxRate = Math.max(0, Math.min(30, Number(values.salesTaxRate) || 0));
  const itemCost = Math.max(0, Number(values.itemCost) || 0);
  const actualShippingCost = Math.max(0, Number(values.actualShippingCost) || 0);
  const gearCategory = values.gearCategory === "general" ? "general" : "guitars";
  const reverbTier = values.reverbTier === "preferred" ? "preferred" : "standard";
  const hasEbayStore = Boolean(values.ebayStore);

  const grossCollected = salePrice + buyerShipping;
  const taxAmount = grossCollected * (salesTaxRate / 100);
  const buyerTotal = grossCollected + taxAmount;

  let reverbSellingFee = 0;
  let reverbProcessingFee = 0;
  let ebayFvf = 0;
  let ebayOrderFee = 0;

  if (grossCollected > 0) {
    reverbSellingFee = Math.min(500, Math.max(0.5, grossCollected * 0.05));
    const reverbProcRate = reverbTier === "preferred" ? 0.0299 : 0.0319;
    reverbProcessingFee = buyerTotal * reverbProcRate + 0.49;

    const ebayBaseRate = gearCategory === "guitars" ? 0.067 : hasEbayStore ? 0.127 : 0.136;
    const ebayThreshold = hasEbayStore ? 2500 : 7500;
    ebayFvf =
      buyerTotal <= ebayThreshold
        ? buyerTotal * ebayBaseRate
        : ebayThreshold * ebayBaseRate + (buyerTotal - ebayThreshold) * 0.0235;
    ebayOrderFee = buyerTotal > 10 ? 0.4 : 0.3;
  }

  const reverbTotalFees = reverbSellingFee + reverbProcessingFee;
  const ebayTotalFees = ebayFvf + ebayOrderFee;

  const reverbNetProfit = grossCollected - reverbTotalFees - itemCost - actualShippingCost;
  const ebayNetProfit = grossCollected - ebayTotalFees - itemCost - actualShippingCost;

  const reverbMargin = grossCollected > 0 ? (reverbNetProfit / grossCollected) * 100 : 0;
  const ebayMargin = grossCollected > 0 ? (ebayNetProfit / grossCollected) * 100 : 0;

  const reverbWins = reverbNetProfit >= ebayNetProfit;
  const betterPlatform = reverbWins ? "Reverb" : "eBay";
  const profitDiff = Math.abs(reverbNetProfit - ebayNetProfit);
  const bestProfit = Math.max(reverbNetProfit, ebayNetProfit);
  const bestMargin = grossCollected > 0 ? (bestProfit / grossCollected) * 100 : 0;

  const winPlatformFee = reverbWins ? reverbSellingFee : ebayFvf;
  const winProcFee = reverbWins ? reverbProcessingFee : ebayOrderFee;
  const totalCost = itemCost + actualShippingCost;
  const denom = grossCollected > 0 ? grossCollected : 1;

  return {
    kpis: [
      {
        id: "reverbNetProfit",
        label: "Reverb Net Profit",
        value: reverbNetProfit,
        format: "currency",
        highlight: reverbWins
      },
      {
        id: "ebayNetProfit",
        label: "eBay Net Profit",
        value: ebayNetProfit,
        format: "currency",
        highlight: !reverbWins
      },
      {
        id: "reverbTotalFees",
        label: "Reverb Total Fees",
        value: reverbTotalFees,
        format: "currency"
      },
      {
        id: "ebayTotalFees",
        label: "eBay Total Fees",
        value: ebayTotalFees,
        format: "currency"
      }
    ],
    breakdown: [
      {
        label: betterPlatform + " Net Profit",
        amount: Math.max(0, bestProfit),
        share: Math.max(0, (bestProfit / denom) * 100),
        colorKey: "net"
      },
      {
        label: reverbWins ? "Reverb Selling Fee (5%)" : "eBay Final Value Fee",
        amount: winPlatformFee,
        share: (winPlatformFee / denom) * 100,
        colorKey: "fee"
      },
      {
        label: reverbWins ? "Reverb Payments Fee" : "eBay Per-Order Fee",
        amount: winProcFee,
        share: (winProcFee / denom) * 100,
        colorKey: "processing"
      },
      {
        label: "COGS & Actual Shipping",
        amount: totalCost,
        share: (totalCost / denom) * 100,
        colorKey: "cost"
      }
    ],
    verdict: {
      tone: bestProfit <= 0 ? "bad" : bestMargin >= 15 ? "good" : "warn",
      title:
        bestProfit <= 0
          ? "Negative net profit on both platforms"
          : profitDiff < 0.01
            ? "Even net profit on Reverb and eBay"
            : betterPlatform + " nets $" + profitDiff.toFixed(2) + " more",
      detail:
        "Reverb nets $" +
        reverbNetProfit.toFixed(2) +
        " (" +
        reverbMargin.toFixed(1) +
        "% margin) after $" +
        reverbTotalFees.toFixed(2) +
        " in fees, vs. eBay at $" +
        ebayNetProfit.toFixed(2) +
        " (" +
        ebayMargin.toFixed(1) +
        "% margin) after $" +
        ebayTotalFees.toFixed(2) +
        " in fees."
    }
  };
}
