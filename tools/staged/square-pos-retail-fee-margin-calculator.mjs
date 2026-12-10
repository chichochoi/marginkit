export const meta = {
  slug: "square-pos-retail-fee-margin-calculator",
  category: "payments",
  shortTitle: "Square POS Fee Calculator",
  title: "Square POS In-Person vs. Online Fee Calculator (2026)",
  metaDescription:
    "Compare 2026 US Square POS card-present, online checkout, invoice, and keyed-in fees plus COGS and instant transfer costs to protect retail margin.",
  heroSubtitle:
    "Compare net take-home and profit margin across Square card-present, online checkout, invoice, and keyed-in US processing rates.",
  badge: "2026 US Rates",
  updatedAt: "2026-12-10",
  queuedOrder: 20,
  inputs: [
    {
      id: "saleAmount",
      label: "Gross Sale Amount (Pre-Tax)",
      type: "number",
      defaultValue: 65,
      min: 0,
      step: 0.01,
      prefix: "$"
    },
    {
      id: "channel",
      label: "Payment Method",
      type: "select",
      defaultValue: "in_person",
      options: [
        { value: "in_person", label: "In-Person Tap / Dip / Swipe (Card-Present)" },
        { value: "online", label: "Online Checkout / Payment Link / Card Invoice" },
        { value: "keyed", label: "Manually Keyed-In / Virtual Terminal / Card-on-File" },
        { value: "ach", label: "Square Invoice via ACH Bank Transfer" }
      ]
    },
    {
      id: "planTier",
      label: "Square Plan Tier",
      type: "select",
      defaultValue: "free",
      options: [
        { value: "free", label: "Square Free ($0/mo)" },
        { value: "plus", label: "Square Plus ($49/mo per location)" },
        { value: "premium", label: "Square Premium ($149/mo per location)" }
      ]
    },
    {
      id: "cogs",
      label: "Product Cost (COGS) & Packaging",
      type: "number",
      defaultValue: 26,
      min: 0,
      step: 0.01,
      prefix: "$"
    },
    {
      id: "salesTaxPct",
      label: "Sales Tax Collected (%)",
      type: "number",
      defaultValue: 0,
      min: 0,
      max: 25,
      step: 0.1,
      suffix: "%",
      help: "Square calculates percentage processing fees on the full tax-inclusive charge."
    },
    {
      id: "instantTransfer",
      label: "Use Instant Transfer (1.95% payout fee)",
      type: "checkbox",
      defaultValue: false
    },
    {
      id: "monthlySalesCount",
      label: "Monthly Transactions (for Plan Allocation)",
      type: "number",
      defaultValue: 250,
      min: 1,
      step: 1,
      help: "Amortizes Square Plus ($49/mo) or Premium ($149/mo) fees across monthly orders."
    }
  ],
  howItWorks: {
    summary:
      "Calculates Square's US processing fee on the tax-inclusive customer charge, adds amortized plan subscription and optional instant transfer costs, and subtracts COGS from pre-tax revenue.",
    formulaSteps: [
      "Gross Customer Charge = Sale Amount × (1 + Sales Tax % / 100)",
      "Processing Fee = (Gross Charge × Channel Rate) + Fixed Per-Transaction Fee (or 1% ACH with $1 min, $10 cap on Plus/Premium)",
      "Amortized Plan Cost = Monthly Subscription ($0, $49, or $149) / Monthly Transactions",
      "Instant Transfer Fee = (Gross Charge - Processing Fee) × 1.95% when enabled",
      "Net Profit = Pre-Tax Sale Amount - Processing Fee - Amortized Plan Cost - Instant Transfer Fee - COGS"
    ],
    feeTable: {
      headers: ["Payment Channel", "Square Free ($0/mo)", "Square Plus ($49/mo)", "Square Premium ($149/mo)"],
      rows: [
        ["In-Person (Tap, Dip, Swipe)", "2.6% + $0.15", "2.5% + $0.15", "2.4% + $0.15"],
        ["Online, Payment Links & Card Invoices", "3.3% + $0.30", "2.9% + $0.30", "2.9% + $0.30"],
        ["Keyed-In, Virtual Terminal & Card-on-File", "3.5% + $0.15", "3.5% + $0.15", "3.5% + $0.15"],
        ["Invoice ACH Bank Transfer", "1.0% ($1 min)", "1.0% ($1 min, $10 cap)", "1.0% ($1 min, $10 cap)"],
        ["Instant / Same-Day Bank Transfer", "1.95% of payout", "1.95% of payout", "1.95% of payout"]
      ]
    }
  },
  tips: [
    {
      title: "Tap or dip instead of keying cards",
      detail:
        "Keyed-in transactions cost 3.5% + $0.15 versus 2.6% + $0.15 in person on Square Free—saving $0.90 per $100 order."
    },
    {
      title: "Check online volume before upgrading to Plus",
      detail:
        "Square Plus drops online checkout fees from 3.3% to 2.9%; you need at least $12,250 in monthly online sales for the 0.4% savings alone to cover the $49 plan."
    },
    {
      title: "Use ACH for invoices over $100",
      detail:
        "ACH bank transfers cost 1% ($1 minimum, capped at $10 on Plus/Premium) versus 2.9%–3.3% + $0.30 for card invoices."
    },
    {
      title: "Skip Instant Transfers for routine cash flow",
      detail:
        "Standard next-business-day deposits are free, whereas Instant Transfers deduct 1.95% of your payout—often nearly doubling total payment costs."
    }
  ],
  faqs: [
    {
      q: "What are Square's 2026 US in-person vs. online processing fees?",
      a: "On Square Free ($0/mo), in-person tap, dip, and swipe payments cost 2.6% + $0.15, while Square Online, payment links, and card invoices cost 3.3% + $0.30. On Square Plus ($49/mo) and Premium ($149/mo), online card fees drop to 2.9% + $0.30, and in-person rates drop to 2.5% + $0.15 (Plus) or 2.4% + $0.15 (Premium)."
    },
    {
      q: "Why does Square charge processing fees on sales tax?",
      a: "Like other US payment processors, Square applies its percentage fee to the total dollar amount authorized on the customer's card—including item price, shipping, tip, and sales tax—even though you remit the sales tax to your state."
    },
    {
      q: "How much does Square charge for keyed-in cards and Virtual Terminal?",
      a: "Manually entered card numbers, Virtual Terminal charges, and Card-on-File payments cost 3.5% + $0.15 across Free, Plus, and Premium plans in the US."
    },
    {
      q: "Are Square refunds or chargebacks charged an extra fee?",
      a: "Square does not charge a dispute/chargeback fee on US merchant accounts, though original processing fees are not returned when you issue a refund."
    }
  ],
  testCases: [
    {
      name: "$65 in-person sale on Square Free",
      inputs: {
        saleAmount: 65,
        channel: "in_person",
        planTier: "free",
        cogs: 26,
        salesTaxPct: 0,
        instantTransfer: false,
        monthlySalesCount: 250
      },
      expected: { kpiId: "netProfit", approx: 37.16, tolerance: 0.02 }
    },
    {
      name: "$65 online checkout on Square Free",
      inputs: {
        saleAmount: 65,
        channel: "online",
        planTier: "free",
        cogs: 26,
        salesTaxPct: 0,
        instantTransfer: false,
        monthlySalesCount: 250
      },
      expected: { kpiId: "netProfit", approx: 36.56, tolerance: 0.02 }
    },
    {
      name: "$100 keyed-in sale with 8% tax and instant transfer on Free",
      inputs: {
        saleAmount: 100,
        channel: "keyed",
        planTier: "free",
        cogs: 35,
        salesTaxPct: 8,
        instantTransfer: true,
        monthlySalesCount: 250
      },
      expected: { kpiId: "netProfit", approx: 59.04, tolerance: 0.02 }
    },
    {
      name: "$1,500 ACH invoice on Square Plus",
      inputs: {
        saleAmount: 1500,
        channel: "ach",
        planTier: "plus",
        cogs: 500,
        salesTaxPct: 0,
        instantTransfer: false,
        monthlySalesCount: 250
      },
      expected: { kpiId: "netProfit", approx: 989.8, tolerance: 0.02 }
    }
  ]
};

export function compute(values) {
  const saleAmount = Math.max(0, Number(values.saleAmount) || 0);
  const cogs = Math.max(0, Number(values.cogs) || 0);
  const salesTaxPct = Math.max(0, Math.min(25, Number(values.salesTaxPct) || 0));
  const monthlySalesCount = Math.max(1, Number(values.monthlySalesCount) || 1);
  const channel = typeof values.channel === "string" ? values.channel : "in_person";
  const planTier = typeof values.planTier === "string" ? values.planTier : "free";
  const instantTransfer = Boolean(values.instantTransfer);

  const taxCollected = saleAmount * (salesTaxPct / 100);
  const grossCollected = saleAmount + taxCollected;

  let processingFee = 0;
  if (grossCollected > 0) {
    if (channel === "in_person") {
      const rate = planTier === "premium" ? 0.024 : planTier === "plus" ? 0.025 : 0.026;
      processingFee = grossCollected * rate + 0.15;
    } else if (channel === "online") {
      const rate = planTier === "plus" || planTier === "premium" ? 0.029 : 0.033;
      processingFee = grossCollected * rate + 0.3;
    } else if (channel === "keyed") {
      processingFee = grossCollected * 0.035 + 0.15;
    } else if (channel === "ach") {
      const rawAch = Math.max(1, grossCollected * 0.01);
      processingFee = planTier === "plus" || planTier === "premium" ? Math.min(10, rawAch) : rawAch;
    }
  }

  const monthlyPlanCost = planTier === "premium" ? 149 : planTier === "plus" ? 49 : 0;
  const planFeePerOrder = saleAmount > 0 ? monthlyPlanCost / monthlySalesCount : 0;

  const netBeforeTransfer = Math.max(0, grossCollected - processingFee);
  const transferFee = instantTransfer && netBeforeTransfer > 0 ? netBeforeTransfer * 0.0195 : 0;

  const totalSquareFees = processingFee + planFeePerOrder + transferFee;
  const netBankDeposit = saleAmount - totalSquareFees;
  const netProfit = netBankDeposit - cogs;
  const netMargin = saleAmount > 0 ? (netProfit / saleAmount) * 100 : 0;
  const effectiveFeeRate = grossCollected > 0 ? (totalSquareFees / grossCollected) * 100 : 0;

  const inPersonRate = planTier === "premium" ? 0.024 : planTier === "plus" ? 0.025 : 0.026;
  const inPersonBaseline = grossCollected > 0 ? grossCollected * inPersonRate + 0.15 : 0;
  const channelPremium = processingFee - inPersonBaseline;

  const denom = saleAmount > 0 ? saleAmount : 1;
  let tone = "bad";
  let title = "Negative order margin";
  if (netMargin >= 25) {
    tone = "good";
    title = "Healthy retail margin";
  } else if (netMargin > 0) {
    tone = "warn";
    title = "Tight order margin";
  }

  const deltaNote =
    channel === "in_person"
      ? "Already using Square's lowest card processing channel."
      : channel === "ach"
      ? "ACH saves $" + Math.max(0, inPersonBaseline - processingFee).toFixed(2) + " vs. card-present on this order."
      : "Costs $" + Math.max(0, channelPremium).toFixed(2) + " more in processing than tapping/dipping in person.";

  return {
    kpis: [
      { id: "netProfit", label: "Net Profit", value: netProfit, format: "currency", highlight: true },
      { id: "netMargin", label: "Net Margin", value: netMargin, format: "percent" },
      { id: "totalSquareFees", label: "Total Square Fees", value: totalSquareFees, format: "currency" },
      { id: "effectiveFeeRate", label: "Effective Fee Rate", value: effectiveFeeRate, format: "percent" },
      { id: "netBankDeposit", label: "Net Payout (Ex-Tax)", value: netBankDeposit, format: "currency" }
    ],
    breakdown: [
      {
        label: "Net Profit",
        amount: Math.max(0, netProfit),
        share: Math.max(0, (netProfit / denom) * 100),
        colorKey: "net"
      },
      {
        label: "Square Processing Fee",
        amount: processingFee,
        share: (processingFee / denom) * 100,
        colorKey: "processing"
      },
      {
        label: "Plan & Instant Transfer",
        amount: planFeePerOrder + transferFee,
        share: ((planFeePerOrder + transferFee) / denom) * 100,
        colorKey: "fee"
      },
      {
        label: "COGS & Packaging",
        amount: cogs,
        share: (cogs / denom) * 100,
        colorKey: "cost"
      }
    ],
    verdict: {
      tone,
      title,
      detail:
        "Net margin is " +
        netMargin.toFixed(1) +
        "% with a " +
        effectiveFeeRate.toFixed(2) +
        "% effective Square fee rate. " +
        deltaNote
    }
  };
}
