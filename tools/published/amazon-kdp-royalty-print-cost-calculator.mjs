export const meta = {
  slug: "amazon-kdp-royalty-print-cost-calculator",
  category: "creator",
  shortTitle: "Amazon KDP Royalty Calculator",
  title: "Amazon KDP Paperback & eBook Royalty Calculator",
  metaDescription: "Calculate 2026 US Amazon KDP paperback printing costs, 60% vs. 50% print royalties, and 70% vs. 35% Kindle eBook royalties after delivery fees.",
  heroSubtitle: "Estimate net author royalties per copy for US Kindle eBooks and KDP paperbacks after printing and delivery fees.",
  badge: "2026 US Rates",
  updatedAt: "2026-12-12",
  queuedOrder: 15,
  inputs: [
    {
      id: "format",
      label: "Book Format & Channel",
      type: "select",
      defaultValue: "paperback",
      options: [
        { value: "paperback", label: "Paperback (Amazon.com Direct)" },
        { value: "paperback_expanded", label: "Paperback (Expanded Distribution)" },
        { value: "ebook", label: "Kindle eBook (Amazon.com)" }
      ]
    },
    {
      id: "listPrice",
      label: "US List Price",
      type: "number",
      defaultValue: 14.99,
      min: 0.99,
      max: 250,
      step: 0.01,
      prefix: "$",
      help: "Paperback direct rate is 60% at $9.99+ and 50% at $9.98 or less; eBook 70% tier covers $2.99–$12.99."
    },
    {
      id: "pageCount",
      label: "Paperback Page Count",
      type: "number",
      defaultValue: 220,
      min: 24,
      max: 828,
      step: 1,
      suffix: "pages",
      help: "B&W and Premium Color support 24–828 pages; Standard Color requires 72–600 pages."
    },
    {
      id: "interiorType",
      label: "Paperback Ink & Trim Size",
      type: "select",
      defaultValue: "bw_regular",
      options: [
        { value: "bw_regular", label: "Black & White — Regular Trim (≤ 6.12\" × 9\")" },
        { value: "bw_large", label: "Black & White — Large Trim (> 6.12\" × 9\")" },
        { value: "std_color_regular", label: "Standard Color — Regular Trim (72+ pages)" },
        { value: "std_color_large", label: "Standard Color — Large Trim (72+ pages)" },
        { value: "prem_color_regular", label: "Premium Color — Regular Trim" },
        { value: "prem_color_large", label: "Premium Color — Large Trim" }
      ]
    },
    {
      id: "ebookTier",
      label: "eBook Royalty Option",
      type: "select",
      defaultValue: "70",
      options: [
        { value: "70", label: "70% Royalty ($2.99–$12.99, minus $0.15/MB)" },
        { value: "35", label: "35% Royalty ($0.99–$200, no delivery fee)" }
      ]
    },
    {
      id: "fileSizeMb",
      label: "eBook File Size",
      type: "number",
      defaultValue: 2.0,
      min: 0,
      max: 650,
      step: 0.1,
      suffix: "MB",
      help: "Amazon charges $0.15 per MB on converted Kindle files in the 70% royalty tier only."
    },
    {
      id: "adSpendPerCopy",
      label: "Amazon Ads Spend per Sale",
      type: "number",
      defaultValue: 0,
      min: 0,
      max: 100,
      step: 0.05,
      prefix: "$",
      help: "Optional ad cost per attributed sale (ACOS % × List Price)."
    }
  ],
  howItWorks: {
    summary: "Applies 2026 Amazon.com KDP print manufacturing formulas (60% at $9.99+, 50% under $9.99, or 40% Expanded Distribution) and Kindle eBook royalty rules (70% minus $0.15/MB delivery vs. 35% flat).",
    formulaSteps: [
      "Paperback Printing Cost = Fixed Base + (Page Count × Per-Page Rate), or flat tier for short B&W (24–110 pp) and short Premium Color (24–40 pp) books.",
      "Paperback Royalty = (List Price × Royalty Tier [60% if ≥ $9.99, 50% if ≤ $9.98, or 40% Expanded]) − Printing Cost.",
      "Kindle eBook 70% Royalty ($2.99–$12.99) = 0.70 × (List Price − [File Size MB × $0.15]); 35% Royalty = 0.35 × List Price.",
      "Net Author Profit = Gross Royalty − Amazon Ads Spend per Sale."
    ],
    feeTable: {
      headers: ["Format / Ink Tier", "2026 US Rate / Print Cost", "Notes"],
      rows: [
        ["Paperback Direct Royalty", "60% ($9.99+) / 50% (≤ $9.98)", "Calculated on list price before printing deduction"],
        ["Expanded Distribution", "40% of List Price", "Wholesalers & third-party bookstores, minus print cost"],
        ["B&W Regular (≤ 6.12\" × 9\")", "$2.30 flat (24–110 pp); $1.00 + $0.012/pg (111+)", "White or cream paper"],
        ["B&W Large (> 6.12\" × 9\")", "$2.84 flat (24–110 pp); $1.00 + $0.017/pg (111+)", "Workbooks, large journals, 8.5\" × 11\""],
        ["Standard Color (72–600 pp)", "$1.00 + $0.0255/pg (Reg) | $0.0402/pg (Large)", "Minimum 72 pages required"],
        ["Premium Color", "$3.60/$4.20 flat (24–40 pp); $1.00 + $0.065/$0.08/pg", "Photo books & illustrated titles"],
        ["Kindle eBook 70% Tier", "70% × (List Price − $0.15/MB)", "Requires $2.99–$12.99 US list price"],
        ["Kindle eBook 35% Tier", "35% × List Price ($0 fee)", "Available from $0.99 to $200.00"]
      ]
    }
  },
  tips: [
    {
      title: "Avoid the $9.98 paperback royalty cliff",
      detail: "On Amazon.com, pricing a paperback at $9.98 instead of $9.99 drops your royalty rate from 60% to 50%—costing roughly $1.00 per copy for a 1-cent discount."
    },
    {
      title: "Compress images in Kindle eBooks",
      detail: "Under the 70% tier, Amazon deducts $0.15/MB before multiplying by 70% (an effective $0.105/MB cut to your royalty). Downsampling oversized PNGs to optimized JPEGs keeps delivery fees under $0.30."
    },
    {
      title: "Switch image-heavy eBooks to 35% when needed",
      detail: "If an illustrated cookbook or photography eBook exceeds roughly 30 MB at a $9.99 price point, the 35% royalty tier (with $0 delivery fee) can pay more than the 70% tier."
    },
    {
      title: "Price paperbacks above the Expanded Distribution floor",
      detail: "Expanded Distribution pays 40% minus printing cost. A 300-page B&W paperback ($4.60 print cost) needs at least an $11.50 list price just to break even on wholesale orders."
    }
  ],
  faqs: [
    {
      q: "Why does the US paperback royalty rate change at $9.99?",
      a: "Starting June 10, 2025, Amazon KDP updated US paperback and hardcover royalties so books priced at $9.99 or higher earn 60% minus printing cost, while books priced at $9.98 or below earn 50% minus printing cost."
    },
    {
      q: "What counts as a Regular vs. Large trim size on KDP?",
      a: "On Amazon.com, Regular trim sizes are 6.12 inches or less in width AND 9 inches or less in height (including 5\" × 8\", 5.5\" × 8.5\", and 6\" × 9\"). Any trim wider than 6.12\" or taller than 9\" (such as 8.5\" × 11\") uses Large trim printing rates."
    },
    {
      q: "When does a Kindle eBook qualify for the 70% royalty rate?",
      a: "To earn 70% on Amazon.com, the eBook must be priced between $2.99 and $12.99, meet Amazon's price-matching and 20%-below-print rules, and not be public domain content. Otherwise, Amazon applies the 35% tier with no delivery fee."
    },
    {
      q: "Are KDP printing costs charged upfront to the author?",
      a: "No. Amazon prints paperbacks on demand and deducts the manufacturing cost directly from each customer sale before paying your net royalty. You only pay printing fees upfront when ordering author copies."
    }
  ],
  testCases: [
    {
      name: "Standard 220-page B&W paperback at $14.99 (60% tier)",
      inputs: {
        format: "paperback",
        listPrice: 14.99,
        pageCount: 220,
        interiorType: "bw_regular",
        ebookTier: "70",
        fileSizeMb: 2.0,
        adSpendPerCopy: 0
      },
      expected: { kpiId: "netRoyalty", approx: 5.35, tolerance: 0.05 }
    },
    {
      name: "Short 100-page B&W paperback at $9.98 (50% cliff)",
      inputs: {
        format: "paperback",
        listPrice: 9.98,
        pageCount: 100,
        interiorType: "bw_regular",
        ebookTier: "70",
        fileSizeMb: 2.0,
        adSpendPerCopy: 0
      },
      expected: { kpiId: "netRoyalty", approx: 2.69, tolerance: 0.05 }
    },
    {
      name: "Kindle eBook 70% tier at $4.99 with 5 MB file",
      inputs: {
        format: "ebook",
        listPrice: 4.99,
        pageCount: 220,
        interiorType: "bw_regular",
        ebookTier: "70",
        fileSizeMb: 5.0,
        adSpendPerCopy: 0
      },
      expected: { kpiId: "netRoyalty", approx: 2.97, tolerance: 0.05 }
    },
    {
      name: "Children's 32-page Premium Color Large Trim at $16.99 with $1.50 ads",
      inputs: {
        format: "paperback",
        listPrice: 16.99,
        pageCount: 32,
        interiorType: "prem_color_large",
        ebookTier: "70",
        fileSizeMb: 2.0,
        adSpendPerCopy: 1.5
      },
      expected: { kpiId: "netRoyalty", approx: 4.49, tolerance: 0.05 }
    }
  ]
};

export function compute(values) {
  const format = typeof values.format === "string" ? values.format : "paperback";
  const rawPrice = Number(values.listPrice);
  const listPrice = Number.isFinite(rawPrice) ? Math.max(0, rawPrice) : 0;
  const rawPages = Number(values.pageCount);
  const pageCount = Number.isFinite(rawPages) ? Math.max(24, Math.min(828, Math.round(rawPages))) : 220;
  const interiorType = typeof values.interiorType === "string" ? values.interiorType : "bw_regular";
  const ebookTierChoice = values.ebookTier === "35" ? "35" : "70";
  const rawFileSize = Number(values.fileSizeMb);
  const fileSizeMb = Number.isFinite(rawFileSize) ? Math.max(0, rawFileSize) : 0;
  const rawAds = Number(values.adSpendPerCopy);
  const adSpend = Number.isFinite(rawAds) ? Math.max(0, rawAds) : 0;

  const isEbook = format === "ebook";
  let royaltyRate = 0;
  let unitCost = 0;
  let royaltyBeforeAds = 0;
  let amazonShare = 0;
  let noteSuffix = "";

  if (isEbook) {
    const eligible70 = listPrice >= 2.99 && listPrice <= 12.99;
    const use70 = ebookTierChoice === "70" && eligible70;
    royaltyRate = use70 ? 0.70 : 0.35;
    unitCost = use70 ? fileSizeMb * 0.15 : 0;
    const netBase = listPrice - unitCost;
    royaltyBeforeAds = netBase * royaltyRate;
    amazonShare = netBase * (1 - royaltyRate);
    if (ebookTierChoice === "70" && !eligible70 && listPrice > 0) {
      noteSuffix = " List price is outside $2.99–$12.99, so KDP applies the 35% tier instead of 70%.";
    }
  } else {
    if (format === "paperback_expanded") {
      royaltyRate = 0.40;
    } else {
      royaltyRate = listPrice >= 9.99 ? 0.60 : 0.50;
    }

    if (interiorType === "bw_regular") {
      unitCost = pageCount <= 110 ? 2.30 : 1.00 + pageCount * 0.012;
    } else if (interiorType === "bw_large") {
      unitCost = pageCount <= 110 ? 2.84 : 1.00 + pageCount * 0.017;
    } else if (interiorType === "std_color_regular") {
      const stdPages = Math.max(72, Math.min(600, pageCount));
      unitCost = 1.00 + stdPages * 0.0255;
      if (pageCount < 72) {
        noteSuffix = " Standard Color requires at least 72 pages (calculated at 72-page minimum).";
      }
    } else if (interiorType === "std_color_large") {
      const stdPages = Math.max(72, Math.min(600, pageCount));
      unitCost = 1.00 + stdPages * 0.0402;
      if (pageCount < 72) {
        noteSuffix = " Standard Color requires at least 72 pages (calculated at 72-page minimum).";
      }
    } else if (interiorType === "prem_color_regular") {
      unitCost = pageCount <= 40 ? 3.60 : 1.00 + pageCount * 0.065;
    } else {
      unitCost = pageCount <= 40 ? 4.20 : 1.00 + pageCount * 0.080;
    }

    royaltyBeforeAds = listPrice * royaltyRate - unitCost;
    amazonShare = listPrice * (1 - royaltyRate);
    if (format === "paperback" && listPrice > 0 && listPrice < 9.99) {
      noteSuffix = " Raising list price to $9.99 unlocks the 60% tier instead of 50%.";
    }
  }

  const netProfit = royaltyBeforeAds - adSpend;
  const netMargin = listPrice > 0 ? (netProfit / listPrice) * 100 : 0;
  const denom = listPrice > 0 ? listPrice : 1;

  const safeProfitShare = Math.max(0, (netProfit / denom) * 100);
  const safeAmazonShare = Math.max(0, (amazonShare / denom) * 100);
  const safeCostShare = Math.max(0, (unitCost / denom) * 100);
  const safeAdShare = Math.max(0, (adSpend / denom) * 100);

  let tone = "good";
  let title = "Healthy author royalty";
  if (netProfit <= 0) {
    tone = "bad";
    title = "Negative royalty per copy";
  } else if (netMargin < 20) {
    tone = "warn";
    title = "Thin author margin";
  }

  const costLabel = isEbook ? "Kindle Delivery Fee" : "KDP Printing Cost";
  const detail =
    "Net royalty is $" +
    netProfit.toFixed(2) +
    " per copy (" +
    netMargin.toFixed(1) +
    "% of list price) at the " +
    Math.round(royaltyRate * 100) +
    "% tier after $" +
    unitCost.toFixed(2) +
    " in " +
    (isEbook ? "delivery" : "printing") +
    " cost." +
    noteSuffix;

  return {
    kpis: [
      { id: "netRoyalty", label: "Net Author Profit / Copy", value: netProfit, format: "currency", highlight: true },
      { id: "netMargin", label: "Author Margin (% of List)", value: netMargin, format: "percent" },
      { id: "unitCost", label: costLabel, value: unitCost, format: "currency" },
      { id: "effectiveRoyaltyRate", label: "Gross Royalty Tier", value: royaltyRate * 100, format: "percent" }
    ],
    breakdown: [
      { label: "Net Author Profit", amount: Math.max(0, netProfit), share: safeProfitShare, colorKey: "net" },
      { label: "Amazon Share", amount: Math.max(0, amazonShare), share: safeAmazonShare, colorKey: "fee" },
      { label: costLabel, amount: unitCost, share: safeCostShare, colorKey: "cost" },
      { label: "Amazon Ads Spend", amount: adSpend, share: safeAdShare, colorKey: "processing" }
    ],
    verdict: {
      tone: tone,
      title: title,
      detail: detail
    }
  };
}
