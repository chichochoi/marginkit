export const meta = {
  slug: "stripe-connect-marketplace-take-rate-calculator",
  category: "payments",
  shortTitle: "Stripe Connect Marketplace Margin",
  title: "Stripe Connect Marketplace Take-Rate & Fee Calculator",
  metaDescription: "Calculate two-sided marketplace net margin after Stripe Connect 2.9% + $0.30 card fees, $2/mo active account fees, and 0.25% + $0.25 payout fees.",
  heroSubtitle: "Model monthly marketplace GMV, platform take rate, and true net margin after Stripe Connect processing, active account, and payout fees.",
  badge: "2026 US Rates",
  updatedAt: "2026-12-28",
  queuedOrder: 37,
  inputs: [
    {
      id: "monthlyGmv",
      label: "Monthly Marketplace GMV",
      type: "number",
      defaultValue: 50000,
      min: 0,
      step: 100,
      prefix: "$",
      help: "Total gross merchandise or service volume processed across all buyer checkouts per month."
    },
    {
      id: "avgOrderValue",
      label: "Average Order Value (AOV)",
      type: "number",
      defaultValue: 100,
      min: 1,
      step: 1,
      prefix: "$",
      help: "Average transaction size; determines monthly transaction count and total $0.30 fixed card fees."
    },
    {
      id: "takeRatePct",
      label: "Platform Take Rate",
      type: "number",
      defaultValue: 15,
      min: 0,
      max: 100,
      step: 0.5,
      suffix: "%",
      help: "Gross commission percentage your marketplace collects on each order before Stripe fees."
    },
    {
      id: "activeSellers",
      label: "Monthly Active Connected Accounts",
      type: "number",
      defaultValue: 100,
      min: 0,
      step: 1,
      help: "Sellers or providers receiving at least one payout this month ($2/mo each when platform controls pricing)."
    },
    {
      id: "payoutsPerSeller",
      label: "Payouts per Seller / Month",
      type: "number",
      defaultValue: 4,
      min: 0,
      max: 31,
      step: 1,
      help: "Payout cadence per active seller (e.g., 4 for weekly payouts, 1 for monthly payouts; $0.25 per payout)."
    },
    {
      id: "pricingModel",
      label: "Stripe Connect Fee Structure",
      type: "select",
      defaultValue: "platform_absorbed",
      options: [
        { value: "platform_absorbed", label: "Platform Handles Pricing (Platform Absorbs Card Fees)" },
        { value: "seller_pays_processing", label: "Platform Handles Pricing (Seller Pays 2.9% + $0.30)" },
        { value: "stripe_direct", label: "Stripe Handles Pricing (Standard / Direct, No $2 or Payout Fee)" }
      ],
      help: "Custom/Express platforms that set pricing pay $2/mo per active account plus 0.25% + $0.25 per payout."
    },
    {
      id: "includeIntlBuffer",
      label: "Include 10% International Card Share (+1.5%)",
      type: "checkbox",
      defaultValue: false,
      help: "Adds Stripe's 1.5% international card surcharge across 10% of GMV (+0.15% blended rate)."
    }
  ],
  howItWorks: {
    summary: "Calculates gross platform commission from monthly GMV and deducts US Stripe Connect card processing (2.9% + $0.30 per order), monthly active account fees ($2.00 per seller with a payout), and payout fees (0.25% of payout volume + $0.25 per payout) to reveal effective net take rate.",
    formulaSteps: [
      "Gross Platform Revenue = Monthly GMV × (Platform Take Rate ÷ 100)",
      "Card Processing Fee = (Monthly GMV × 2.9%) + (Orders × $0.30) + Optional International Surcharge",
      "Connect Account Fees = Monthly Active Connected Accounts × $2.00 (when platform handles pricing)",
      "Connect Payout Fees = (Seller Payout Volume × 0.25%) + (Active Accounts × Payouts/Month × $0.25)",
      "Net Platform Revenue = Gross Platform Revenue - Platform-Borne Card Fees - Account Fees - Payout Fees"
    ],
    feeTable: {
      headers: ["Stripe Connect Fee", "2026 US Rate", "When It Applies"],
      rows: [
        ["Card Processing", "2.9% + $0.30", "Per successful US domestic card transaction"],
        ["International Cards", "+1.5% (+1.0% FX)", "Non-US cards (plus 1% if currency conversion needed)"],
        ["Active Connected Account", "$2.00 / month", "Per account receiving a payout when platform sets pricing"],
        ["Connected Account Payout", "0.25% + $0.25", "Per payout sent when platform handles Connect pricing"],
        ["Stripe-Handled Pricing", "$0 account / $0 payout", "When Stripe bills Standard/direct accounts directly"]
      ]
    }
  },
  tips: [
    {
      title: "Switch weekly payouts to biweekly or monthly",
      detail: "Paying out 100 sellers weekly costs 400 × $0.25 ($100/mo) in flat payout fees alone; moving to monthly payouts cuts fixed payout fees by 75%."
    },
    {
      title: "Watch fixed $0.30 card fees on low-AOV orders",
      detail: "On a $15 order, $0.30 is an extra 2.0% drag on top of 2.9%, bringing card processing to 4.9% of GMV and wiping out sub-6% take rates."
    },
    {
      title: "Pass processing or use a split buyer service fee",
      detail: "When your marketplace take rate is under 10%, charging a 3% buyer service fee or passing 2.9% + $0.30 to sellers preserves most of your margin."
    },
    {
      title: "Only active payout months trigger the $2 fee",
      detail: "Stripe Connect only charges the $2 monthly active account fee in calendar months where a connected seller actually receives a payout."
    }
  ],
  faqs: [
    {
      q: "What is the difference between gross take rate and effective net take rate?",
      a: "Gross take rate is the headline commission percentage you charge sellers (for example, 15% of GMV). Effective net take rate is what your marketplace actually retains after paying Stripe card processing, $2 monthly active account fees, and 0.25% + $0.25 payout fees."
    },
    {
      q: "When does Stripe Connect charge $2 per active account and 0.25% + $0.25 per payout?",
      a: "Those fees apply when your platform uses Custom or Express Connect accounts and handles pricing or fee collection itself. If you let Stripe handle pricing directly with Standard-style connected accounts, Stripe waives the $2 active account fee and the 0.25% + $0.25 payout fee."
    },
    {
      q: "Are Stripe Connect payout fees calculated on total GMV or net seller payouts?",
      a: "The 0.25% variable payout fee applies to the funds actually paid out from your platform to connected accounts' bank accounts or debit cards, which is GMV minus your platform take rate (and minus processing fees if sellers bear them)."
    },
    {
      q: "How do international cards affect marketplace take-rate margins?",
      a: "Stripe adds a 1.5% fee for international cards (and another 1.0% if currency conversion is required). Even if only 10% to 20% of buyers use non-US cards, unhedged international fees can quietly reduce a marketplace's net take rate by 0.15% to 0.50% of GMV."
    }
  ],
  testCases: [
    {
      name: "Standard $50k GMV marketplace at 15% take rate",
      inputs: {
        monthlyGmv: 50000,
        avgOrderValue: 100,
        takeRatePct: 15,
        activeSellers: 100,
        payoutsPerSeller: 4,
        pricingModel: "platform_absorbed",
        includeIntlBuffer: false
      },
      expected: {
        kpiId: "netPlatformProfit",
        approx: 5493.75,
        tolerance: 0.05
      }
    },
    {
      name: "Low-AOV $10k GMV marketplace at 5% take rate",
      inputs: {
        monthlyGmv: 10000,
        avgOrderValue: 20,
        takeRatePct: 5,
        activeSellers: 50,
        payoutsPerSeller: 4,
        pricingModel: "platform_absorbed",
        includeIntlBuffer: false
      },
      expected: {
        kpiId: "netPlatformProfit",
        approx: -113.75,
        tolerance: 0.05
      }
    },
    {
      name: "Stripe-handled pricing on $50k GMV at 12% take rate",
      inputs: {
        monthlyGmv: 50000,
        avgOrderValue: 100,
        takeRatePct: 12,
        activeSellers: 100,
        payoutsPerSeller: 4,
        pricingModel: "stripe_direct",
        includeIntlBuffer: false
      },
      expected: {
        kpiId: "netPlatformProfit",
        approx: 6000,
        tolerance: 0.05
      }
    }
  ]
};

export function compute(values) {
  const rawGmv = Number(values.monthlyGmv);
  const monthlyGmv = Number.isFinite(rawGmv) ? Math.max(0, rawGmv) : 0;

  const rawAov = Number(values.avgOrderValue);
  const avgOrderValue = Number.isFinite(rawAov) && rawAov > 0 ? rawAov : 100;

  const rawTakeRate = Number(values.takeRatePct);
  const takeRatePct = Number.isFinite(rawTakeRate) ? Math.min(100, Math.max(0, rawTakeRate)) : 15;

  const rawSellers = Number(values.activeSellers);
  const activeSellers = Number.isFinite(rawSellers) ? Math.max(0, Math.round(rawSellers)) : 0;

  const rawPayouts = Number(values.payoutsPerSeller);
  const payoutsPerSeller = Number.isFinite(rawPayouts) ? Math.max(0, rawPayouts) : 0;

  const pricingModel = values.pricingModel === "seller_pays_processing" || values.pricingModel === "stripe_direct"
    ? values.pricingModel
    : "platform_absorbed";

  const includeIntlBuffer = Boolean(values.includeIntlBuffer);

  const txCount = monthlyGmv > 0 ? monthlyGmv / avgOrderValue : 0;
  const grossPlatformRevenue = monthlyGmv * (takeRatePct / 100);
  const intlSurcharge = includeIntlBuffer ? monthlyGmv * 0.0015 : 0;
  const cardProcessingTotal = monthlyGmv > 0
    ? (monthlyGmv * 0.029) + (txCount * 0.30) + intlSurcharge
    : 0;

  let platformCardFee = 0;
  let activeAccountFees = 0;
  let payoutFees = 0;
  let sellerNetTakeHome = 0;

  if (pricingModel === "stripe_direct") {
    sellerNetTakeHome = Math.max(0, monthlyGmv - grossPlatformRevenue - cardProcessingTotal);
  } else if (pricingModel === "seller_pays_processing") {
    activeAccountFees = activeSellers * 2.00;
    const totalPayoutCount = activeSellers * payoutsPerSeller;
    sellerNetTakeHome = Math.max(0, monthlyGmv - grossPlatformRevenue - cardProcessingTotal);
    payoutFees = sellerNetTakeHome > 0
      ? (sellerNetTakeHome * 0.0025) + (totalPayoutCount * 0.25)
      : 0;
  } else {
    platformCardFee = cardProcessingTotal;
    activeAccountFees = activeSellers * 2.00;
    const totalPayoutCount = activeSellers * payoutsPerSeller;
    sellerNetTakeHome = Math.max(0, monthlyGmv - grossPlatformRevenue);
    payoutFees = sellerNetTakeHome > 0
      ? (sellerNetTakeHome * 0.0025) + (totalPayoutCount * 0.25)
      : 0;
  }

  const connectFees = activeAccountFees + payoutFees;
  const totalStripeFees = platformCardFee + connectFees;
  const netPlatformProfit = grossPlatformRevenue - totalStripeFees;
  const netTakeRatePct = monthlyGmv > 0 ? (netPlatformProfit / monthlyGmv) * 100 : 0;
  const platformFeeMarginPct = grossPlatformRevenue > 0 ? (netPlatformProfit / grossPlatformRevenue) * 100 : 0;
  const denom = monthlyGmv > 0 ? monthlyGmv : 1;

  let tone = "good";
  let verdictTitle = "Healthy marketplace unit economics";
  let verdictDetail = "Platform retains " + platformFeeMarginPct.toFixed(1) + "% of gross commissions for a " + netTakeRatePct.toFixed(2) + "% effective net take rate ($" + netPlatformProfit.toFixed(2) + "/mo).";

  if (monthlyGmv === 0) {
    tone = "warn";
    verdictTitle = "Enter monthly GMV";
    verdictDetail = "Add your expected monthly marketplace GMV to model Stripe Connect fees and net take rate.";
  } else if (netPlatformProfit <= 0) {
    tone = "bad";
    verdictTitle = "Negative platform margin";
    verdictDetail = "Stripe Connect and card fees exceed gross commissions by $" + Math.abs(netPlatformProfit).toFixed(2) + "/mo. Increase take rate, pass card fees to sellers, or cut payout frequency.";
  } else if (platformFeeMarginPct < 50) {
    tone = "warn";
    verdictTitle = "Compressed take-rate margin";
    verdictDetail = "Platform keeps " + platformFeeMarginPct.toFixed(1) + "% of gross commissions (" + netTakeRatePct.toFixed(2) + "% effective net take rate) after $" + totalStripeFees.toFixed(2) + " in Stripe fees.";
  }

  return {
    kpis: [
      { id: "netPlatformProfit", label: "Net Platform Revenue", value: netPlatformProfit, format: "currency", highlight: true },
      { id: "netTakeRatePct", label: "Effective Net Take Rate", value: netTakeRatePct, format: "percent" },
      { id: "totalStripeFees", label: "Platform Stripe Fees", value: totalStripeFees, format: "currency" },
      { id: "platformFeeMarginPct", label: "Platform Fee Margin", value: platformFeeMarginPct, format: "percent" },
      { id: "sellerNetTakeHome", label: "Seller Net Payout Pool", value: sellerNetTakeHome, format: "currency" }
    ],
    breakdown: [
      { label: "Net Platform Revenue", amount: Math.max(0, netPlatformProfit), share: Math.max(0, (netPlatformProfit / denom) * 100), colorKey: "net" },
      { label: "Connect Account & Payout Fees", amount: connectFees, share: (connectFees / denom) * 100, colorKey: "fee" },
      { label: "Card Processing Fees", amount: cardProcessingTotal, share: (cardProcessingTotal / denom) * 100, colorKey: "processing" },
      { label: "Seller Net Payout Pool", amount: sellerNetTakeHome, share: (sellerNetTakeHome / denom) * 100, colorKey: "cost" }
    ],
    verdict: {
      tone: tone,
      title: verdictTitle,
      detail: verdictDetail
    }
  };
}
