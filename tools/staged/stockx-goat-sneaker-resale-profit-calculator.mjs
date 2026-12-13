export const meta = {
  slug: "stockx-goat-sneaker-resale-profit-calculator",
  category: "ecommerce",
  shortTitle: "StockX vs. GOAT Profit Calculator",
  title: "StockX vs. GOAT Sneaker Resale Profit Calculator (2026)",
  metaDescription: "Compare StockX Seller Level 1-5 fees vs. GOAT commission, shipping, and 2.9% cash-out fees to find your highest 2026 US sneaker resale net profit.",
  heroSubtitle: "Compare side-by-side take-home profit and net margin on StockX (Levels 1–5) versus GOAT (commission, shipping, and cash-out fees).",
  badge: "2026 US Rates",
  updatedAt: "2026-12-13",
  queuedOrder: 23,
  inputs: [
    {
      id: "salePrice",
      label: "Target Sale Price",
      type: "number",
      defaultValue: 280,
      min: 0,
      step: 1,
      prefix: "$"
    },
    {
      id: "purchaseCost",
      label: "Sneaker Cost (Retail / Buy Price)",
      type: "number",
      defaultValue: 180,
      min: 0,
      step: 1,
      prefix: "$"
    },
    {
      id: "inboundShipping",
      label: "Inbound Tax & Shipping Paid",
      type: "number",
      defaultValue: 0,
      min: 0,
      step: 0.5,
      prefix: "$",
      help: "Any sales tax or shipping cost you paid when acquiring the pair"
    },
    {
      id: "stockxLevel",
      label: "StockX Seller Level",
      type: "select",
      defaultValue: "1",
      options: [
        { value: "1", label: "Level 1 — 9.0% transaction fee (starter)" },
        { value: "2", label: "Level 2 — 8.5% (12+ sales or $1.5k/qtr)" },
        { value: "3", label: "Level 3 — 8.0% (40+ sales or $5k/qtr)" },
        { value: "4", label: "Level 4 — 7.5% (200+ sales or $25k/qtr)" },
        { value: "5", label: "Level 5 — 7.0% (800+ sales or $100k/qtr)" }
      ]
    },
    {
      id: "stockxShipping",
      label: "StockX US Seller Shipping",
      type: "number",
      defaultValue: 5,
      min: 0,
      step: 0.5,
      prefix: "$",
      help: "Standard US StockX seller shipping fee is $5.00 ($0 for eligible Flex/drop-off promos)"
    },
    {
      id: "goatRating",
      label: "GOAT Seller Rating Tier",
      type: "select",
      defaultValue: "90",
      options: [
        { value: "90", label: "90+ Rating — 9.5% standard commission" },
        { value: "70", label: "70–89 Rating — 15.0% penalty commission" },
        { value: "50", label: "50–69 Rating — 20.0% penalty commission" },
        { value: "0", label: "Below 50 Rating — 25.0% penalty commission" }
      ]
    },
    {
      id: "goatDropOff",
      label: "Use GOAT Drop-Off ($0 shipping vs $5)",
      type: "checkbox",
      defaultValue: false,
      help: "Drop off at an eligible GOAT / Flight Club partner location to waive the $5.00 prepaid label fee"
    },
    {
      id: "goatCashOut",
      label: "Include GOAT 2.9% Cash-Out Fee",
      type: "checkbox",
      defaultValue: true,
      help: "Charged when withdrawing earnings via ACH or PayPal; waived if spent as GOAT credit"
    },
    {
      id: "focusPlatform",
      label: "Cost Breakdown View",
      type: "select",
      defaultValue: "winner",
      options: [
        { value: "winner", label: "Winning Platform (Higher Net Profit)" },
        { value: "stockx", label: "StockX Cost Breakdown" },
        { value: "goat", label: "GOAT Cost Breakdown" }
      ]
    }
  ],
  howItWorks: {
    summary: "Calculates exact 2026 US seller payouts for both StockX and GOAT after tiered marketplace commissions, payment processing or cash-out fees, flat shipping deductions, and your sneaker acquisition cost.",
    formulaSteps: [
      "StockX Variable Fees = max($5.00 US minimum, Sale Price × (Level Rate [7.0%–9.0%] + 3.0% Processing))",
      "StockX Net Profit = Sale Price - StockX Variable Fees - StockX Shipping ($5.00) - Sneaker Cost",
      "GOAT Post-Sale Balance = Sale Price - (Sale Price × GOAT Commission [9.5%–25.0%]) - GOAT Shipping ($5.00 or $0 Drop-Off)",
      "GOAT Net Profit = GOAT Post-Sale Balance - (GOAT Post-Sale Balance × 2.9% Cash-Out Fee if withdrawn) - Sneaker Cost"
    ],
    feeTable: {
      headers: ["Fee Component", "StockX (2026 US)", "GOAT (2026 US)"],
      rows: [
        ["Base Commission", "9.0% (Lvl 1) down to 7.0% (Lvl 5)", "9.5% (Rating 90+; 15%–25% if penalized)"],
        ["Payment / Cash-Out Fee", "3.0% payment processing on sale", "2.9% cash-out fee on payout (ACH / PayPal)"],
        ["Minimum Variable Fee", "$5.00 minimum seller fee", "No $5 minimum; $25 minimum cash-out balance"],
        ["Prepaid US Shipping", "$5.00 flat seller shipping deduction", "$5.00 prepaid label ($0 at partner drop-off)"]
      ]
    }
  },
  tips: [
    {
      title: "Level 1 StockX vs. GOAT is nearly a tie at 12%",
      detail: "StockX Level 1 charges 9% + 3% (12% total), while GOAT charges 9.5% upfront plus 2.9% on the remaining 90.5% payout (~12.12% effective before shipping). Compare live bid prices before picking a platform."
    },
    {
      title: "Use GOAT credit to dodge the 2.9% cash-out fee",
      detail: "If you source personal pairs or inventory on GOAT, keeping earnings in your GOAT balance waives the 2.9% withdrawal fee and immediately widens GOAT's margin advantage."
    },
    {
      title: "Protect your 90+ GOAT seller rating",
      detail: "Every cancelled order drops your GOAT score by 10 points; dipping below 90 bumps your commission from 9.5% straight to 15%, wiping out profit on low-margin flips."
    },
    {
      title: "Factor StockX's $5 minimum fee on budget pairs",
      detail: "On sub-$42 sales on StockX Level 1, the $5.00 minimum seller fee plus $5.00 shipping takes $10 before cost. Higher-ticket pairs absorb flat $5 shipping deductions much better."
    }
  ],
  faqs: [
    {
      q: "Which platform pays more in 2026: StockX or GOAT?",
      a: "At equal sale prices, StockX Level 1 (12% + $5 shipping) and standard GOAT with cash-out (9.5% + $5 shipping + 2.9% cash-out) differ by only pennies. StockX pulls ahead once you reach Level 2–5 (11.5% down to 10%), while GOAT wins if you use partner drop-off ($0 shipping) or spend your balance without cashing out."
    },
    {
      q: "How does GOAT's 2.9% cash-out fee get calculated?",
      a: "GOAT deducts your commission (9.5% for 90+ rating) and $5.00 shipping fee at sale time. When you withdraw the remaining balance to your bank account (ACH) or PayPal, GOAT charges 2.9% on the net payout amount."
    },
    {
      q: "How do I unlock lower StockX Seller Levels?",
      a: "StockX evaluates quarterly sales volume or gross sales: Level 2 requires 12 sales or $1,500; Level 3 requires 40 sales or $5,000; Level 4 requires 200 sales or $25,000; and Level 5 requires 800 sales or $100,000 per calendar quarter."
    },
    {
      q: "Does StockX have a minimum seller fee?",
      a: "Yes. For US sellers, StockX enforces a $5.00 minimum combined seller fee on low-value items if the percentage-based transaction and processing fees total less than $5.00, plus the $5.00 US seller shipping fee."
    }
  ],
  testCases: [
    {
      name: "Default $280 pair (StockX Level 1 vs GOAT standard cashout)",
      inputs: {
        salePrice: 280,
        purchaseCost: 180,
        inboundShipping: 0,
        stockxLevel: "1",
        stockxShipping: 5,
        goatRating: "90",
        goatDropOff: false,
        goatCashOut: true,
        focusPlatform: "winner"
      },
      expected: { kpiId: "stockxNetProfit", approx: 61.4, tolerance: 0.05 }
    },
    {
      name: "High-volume $400 pair (StockX Level 5 vs GOAT cashout)",
      inputs: {
        salePrice: 400,
        purchaseCost: 250,
        inboundShipping: 0,
        stockxLevel: "5",
        stockxShipping: 5,
        goatRating: "90",
        goatDropOff: false,
        goatCashOut: true,
        focusPlatform: "stockx"
      },
      expected: { kpiId: "netProfit", approx: 105.0, tolerance: 0.05 }
    },
    {
      name: "GOAT Drop-Off + Credit on $200 pair",
      inputs: {
        salePrice: 200,
        purchaseCost: 140,
        inboundShipping: 0,
        stockxLevel: "1",
        stockxShipping: 5,
        goatRating: "90",
        goatDropOff: true,
        goatCashOut: false,
        focusPlatform: "goat"
      },
      expected: { kpiId: "goatNetProfit", approx: 41.0, tolerance: 0.05 }
    }
  ]
};

export function compute(values) {
  const salePrice = Math.max(0, Number(values.salePrice) || 0);
  const purchaseCost = Math.max(0, Number(values.purchaseCost) || 0);
  const inboundShipping = Math.max(0, Number(values.inboundShipping) || 0);
  const totalAcquisitionCost = purchaseCost + inboundShipping;

  const stockxRates = { "1": 0.09, "2": 0.085, "3": 0.08, "4": 0.075, "5": 0.07 };
  const stockxTxRate = stockxRates[String(values.stockxLevel || "1")] ?? 0.09;
  const stockxShipInput = values.stockxShipping === undefined ? 5 : Math.max(0, Number(values.stockxShipping) || 0);
  const stockxShip = salePrice > 0 ? stockxShipInput : 0;

  const rawStockxTx = salePrice * stockxTxRate;
  const rawStockxProc = salePrice * 0.03;
  let stockxTxFee = rawStockxTx;
  let stockxProcFee = rawStockxProc;
  if (salePrice > 0 && rawStockxTx + rawStockxProc < 5) {
    stockxProcFee = rawStockxProc;
    stockxTxFee = Math.max(0, 5 - stockxProcFee);
  }
  const stockxTotalFees = stockxTxFee + stockxProcFee + stockxShip;
  const stockxNetProfit = salePrice - stockxTotalFees - totalAcquisitionCost;
  const stockxMargin = salePrice > 0 ? (stockxNetProfit / salePrice) * 100 : 0;

  const goatRates = { "90": 0.095, "70": 0.15, "50": 0.20, "0": 0.25 };
  const goatCommRate = goatRates[String(values.goatRating || "90")] ?? 0.095;
  const goatDropOff = Boolean(values.goatDropOff);
  const goatCashOut = values.goatCashOut === undefined ? true : Boolean(values.goatCashOut);

  const goatCommission = salePrice * goatCommRate;
  const goatShipFee = salePrice > 0 && !goatDropOff ? 5 : 0;
  const goatBalanceAfterSale = salePrice - goatCommission - goatShipFee;
  const goatCashOutFee = goatCashOut && goatBalanceAfterSale > 0 ? goatBalanceAfterSale * 0.029 : 0;
  const goatTotalFees = goatCommission + goatShipFee + goatCashOutFee;
  const goatNetProfit = salePrice - goatTotalFees - totalAcquisitionCost;
  const goatMargin = salePrice > 0 ? (goatNetProfit / salePrice) * 100 : 0;

  const stockxWins = stockxNetProfit >= goatNetProfit;
  const focus = values.focusPlatform === "stockx" || values.focusPlatform === "goat"
    ? values.focusPlatform
    : (stockxWins ? "stockx" : "goat");

  const activeNet = focus === "stockx" ? stockxNetProfit : goatNetProfit;
  const activeMargin = focus === "stockx" ? stockxMargin : goatMargin;
  const profitAdvantage = Math.abs(stockxNetProfit - goatNetProfit);
  const denom = salePrice > 0 ? salePrice : 1;

  const breakdown = focus === "stockx"
    ? [
        { label: "StockX Net Profit", amount: Math.max(0, stockxNetProfit), share: Math.max(0, (stockxNetProfit / denom) * 100), colorKey: "net" },
        { label: "StockX Transaction Fee", amount: stockxTxFee, share: (stockxTxFee / denom) * 100, colorKey: "fee" },
        { label: "Payment Processing (3%)", amount: stockxProcFee, share: (stockxProcFee / denom) * 100, colorKey: "processing" },
        { label: "Pair Cost & Shipping", amount: totalAcquisitionCost + stockxShip, share: ((totalAcquisitionCost + stockxShip) / denom) * 100, colorKey: "cost" }
      ]
    : [
        { label: "GOAT Net Profit", amount: Math.max(0, goatNetProfit), share: Math.max(0, (goatNetProfit / denom) * 100), colorKey: "net" },
        { label: "GOAT Commission", amount: goatCommission, share: (goatCommission / denom) * 100, colorKey: "fee" },
        { label: "Cash-Out Fee (2.9%)", amount: goatCashOutFee, share: (goatCashOutFee / denom) * 100, colorKey: "processing" },
        { label: "Pair Cost & Shipping", amount: totalAcquisitionCost + goatShipFee, share: ((totalAcquisitionCost + goatShipFee) / denom) * 100, colorKey: "cost" }
      ];

  const winnerName = stockxWins ? "StockX" : "GOAT";
  const bestNet = stockxWins ? stockxNetProfit : goatNetProfit;
  const bestMargin = stockxWins ? stockxMargin : goatMargin;
  const tone = bestNet <= 0 ? "bad" : bestMargin >= 15 ? "good" : "warn";
  const title = bestNet <= 0
    ? "Unprofitable flip on both platforms"
    : winnerName + " wins by $" + profitAdvantage.toFixed(2);
  const detail = "StockX nets $" + stockxNetProfit.toFixed(2) + " (" + stockxMargin.toFixed(1) + "% margin) vs. GOAT at $" + goatNetProfit.toFixed(2) + " (" + goatMargin.toFixed(1) + "% margin).";

  return {
    kpis: [
      {
        id: "netProfit",
        label: focus === "stockx" ? "StockX Net Profit" : "GOAT Net Profit",
        value: activeNet,
        format: "currency",
        highlight: true
      },
      { id: "stockxNetProfit", label: "StockX Net Profit", value: stockxNetProfit, format: "currency" },
      { id: "goatNetProfit", label: "GOAT Net Profit", value: goatNetProfit, format: "currency" },
      { id: "netMargin", label: "Focused Net Margin", value: activeMargin, format: "percent" },
      { id: "profitAdvantage", label: "Platform Spread", value: profitAdvantage, format: "currency" }
    ],
    breakdown,
    verdict: { tone, title, detail }
  };
}
