export const meta = {
  slug: "quickbooks-payments-vs-stripe-invoice-fee-calculator",
  category: "payments",
  shortTitle: "QuickBooks vs. Stripe Fees",
  title: "QuickBooks Payments vs. Stripe B2B Invoice Fee Calculator",
  metaDescription:
    "Compare QuickBooks Payments (2.99% card, 1% uncapped ACH) vs. Stripe (2.9% + $0.30 card, 0.8% ACH capped at $5) for 2026 US B2B invoices.",
  heroSubtitle:
    "Compare monthly and annual B2B invoice processing fees across invoice size, ACH bank transfer mix, and Stripe Invoicing add-ons.",
  badge: "2026 US Rates",
  updatedAt: "2027-01-02",
  queuedOrder: 42,
  inputs: [
    {
      id: "avgInvoiceAmount",
      label: "Average Invoice Amount",
      type: "number",
      defaultValue: 2500,
      min: 1,
      step: 50,
      prefix: "$",
      help: "Typical B2B invoice amount collected per payment."
    },
    {
      id: "monthlyInvoices",
      label: "Paid Invoices per Month",
      type: "number",
      defaultValue: 12,
      min: 1,
      step: 1,
      help: "Total number of client invoices paid each month."
    },
    {
      id: "achSharePct",
      label: "ACH Bank Transfer Share",
      type: "number",
      defaultValue: 70,
      min: 0,
      max: 100,
      step: 5,
      suffix: "%",
      help: "Share of invoices paid via ACH bank transfer; remainder is paid by card."
    },
    {
      id: "stripeInvoicingTier",
      label: "Stripe Invoicing Add-On",
      type: "select",
      defaultValue: "none",
      options: [
        { value: "none", label: "Payment Links / API (0%)" },
        { value: "starter", label: "Invoicing Starter (+0.4%)" },
        { value: "plus", label: "Invoicing Plus (+0.5%)" }
      ],
      help: "Hosted Stripe Invoicing adds 0.4% (Starter) or 0.5% (Plus) on paid invoices."
    },
    {
      id: "includeInternationalPct",
      label: "International Card Share",
      type: "number",
      defaultValue: 0,
      min: 0,
      max: 100,
      step: 5,
      suffix: "%",
      help: "Share of card invoices on non-US cards (+1.0% on QuickBooks, +1.5% on Stripe)."
    }
  ],
  howItWorks: {
    summary:
      "Models 2026 US standard pay-as-you-go processing schedules for QuickBooks Payments and Stripe across your monthly invoice volume, ACH-to-card split, and optional Stripe Invoicing fees.",
    formulaSteps: [
      "Monthly Gross Volume = Average Invoice Amount x Paid Invoices per Month",
      "QuickBooks Fees = (ACH Volume x 1.0% uncapped) + (Card Volume x (2.99% + 1.0% x International Card Share))",
      "Stripe Fees = (ACH Invoices x min($5.00, Invoice x 0.8%)) + (Card Invoices x (Invoice x (2.9% + 1.5% x Intl Share) + $0.30)) + (Gross Volume x Stripe Invoicing Tier)",
      "Monthly Fee Savings = |QuickBooks Monthly Fees - Stripe Monthly Fees|, with Annualized Savings = Monthly Fee Savings x 12"
    ],
    feeTable: {
      headers: ["Payment Method", "QuickBooks Payments (2026)", "Stripe Standard US (2026)"],
      rows: [
        ["Invoiced Domestic Card", "2.99% (no fixed fee)", "2.9% + $0.30 per invoice"],
        ["ACH Bank Transfer", "1.0% uncapped (new accounts)", "0.8% capped at $5.00 max"],
        ["Hosted Invoicing Add-On", "$0 extra (requires QBO plan)", "0% (Links/API), 0.4% Starter, 0.5% Plus"],
        ["International Card Surcharge", "+1.0% on foreign cards", "+1.5% on foreign cards"]
      ]
    }
  },
  tips: [
    {
      title: "Watch QuickBooks' uncapped 1% ACH on large invoices",
      detail:
        "Since September 2023, standard QuickBooks Payments accounts pay 1% with no dollar cap on ACH, costing $50 on a $5,000 invoice versus Stripe's $5.00 ACH cap."
    },
    {
      title: "Use Payment Links or accounting sync to avoid 0.4% Invoicing fees",
      detail:
        "Stripe Invoicing Starter (0.4%) and Plus (0.5%) apply on top of card and ACH fees. Sending Stripe Payment Links or syncing invoices via API avoids that extra percentage."
    },
    {
      title: "Separate card-heavy small invoices from large ACH retainers",
      detail:
        "On small domestic card invoices without Stripe Invoicing, QuickBooks (2.99% flat) beats Stripe (2.9% + $0.30) below $333.33 per invoice because Stripe charges $0.30 fixed."
    },
    {
      title: "Factor in QuickBooks Online subscription and instant payouts",
      detail:
        "QuickBooks Payments requires an active QBO plan ($38-$340/mo list price), while instant payouts cost ~1.75% on QuickBooks or 1.5% ($0.50 min) on Stripe."
    }
  ],
  faqs: [
    {
      q: "Why does Stripe ACH cost so much less than QuickBooks ACH on big B2B invoices?",
      a: "Stripe caps US ACH Direct Debit fees at $5.00 per transaction (reached at $625), whereas standard QuickBooks Payments accounts activated after September 2023 pay an uncapped 1.0% fee on every ACH invoice."
    },
    {
      q: "When is QuickBooks Payments cheaper than Stripe for invoiced cards?",
      a: "At standard 2026 rates, QuickBooks charges 2.99% with no $0.30 fixed fee while Stripe charges 2.9% + $0.30. Without Stripe Invoicing add-ons, QuickBooks is cheaper on domestic card invoices under $333.33."
    },
    {
      q: "Does Stripe always charge the 0.4% Invoicing fee?",
      a: "No. The 0.4% Starter (or 0.5% Plus) fee applies only when you use Stripe's hosted Invoicing product. Collecting via Stripe Payment Links, Checkout, or a third-party invoicing tool integrated via Stripe API avoids the 0.4% add-on."
    },
    {
      q: "What if I have a legacy QuickBooks Payments account with an ACH cap?",
      a: "QuickBooks accounts activated before September 2023 may still be grandfathered into capped ACH pricing (often $10-$20 max). Check your Intuit Merchant Service Center rate sheet before switching processors."
    }
  ],
  testCases: [
    {
      name: "Standard $2,500 B2B invoices (70% ACH, Payment Links)",
      inputs: {
        avgInvoiceAmount: 2500,
        monthlyInvoices: 12,
        achSharePct: 70,
        stripeInvoicingTier: "none",
        includeInternationalPct: 0
      },
      expected: { kpiId: "monthlySavings", approx: 175.02, tolerance: 0.05 }
    },
    {
      name: "Small $200 card-only invoices with Stripe Invoicing Starter",
      inputs: {
        avgInvoiceAmount: 200,
        monthlyInvoices: 25,
        achSharePct: 0,
        stripeInvoicingTier: "starter",
        includeInternationalPct: 0
      },
      expected: { kpiId: "monthlySavings", approx: 23.0, tolerance: 0.05 }
    },
    {
      name: "Mid-size $400 ACH-only invoices below Stripe $5 cap",
      inputs: {
        avgInvoiceAmount: 400,
        monthlyInvoices: 10,
        achSharePct: 100,
        stripeInvoicingTier: "none",
        includeInternationalPct: 0
      },
      expected: { kpiId: "monthlySavings", approx: 8.0, tolerance: 0.05 }
    }
  ]
};

export function compute(values) {
  const avgInvoice = Math.max(0, Number(values.avgInvoiceAmount) || 0);
  const invoices = Math.max(0, Number(values.monthlyInvoices) || 0);
  const achPct = Math.min(100, Math.max(0, Number(values.achSharePct) || 0));
  const intlPct = Math.min(100, Math.max(0, Number(values.includeInternationalPct) || 0));
  const tier = String(values.stripeInvoicingTier || "none");

  const grossVolume = avgInvoice * invoices;
  const achShare = achPct / 100;
  const cardShare = 1 - achShare;
  const intlShare = intlPct / 100;

  const achCount = invoices * achShare;
  const cardCount = invoices * cardShare;

  const qbAchFeePerInv = avgInvoice * 0.01;
  const qbCardRate = 0.0299 + 0.01 * intlShare;
  const qbCardFeePerInv = avgInvoice * qbCardRate;
  const qbTotalFees = achCount * qbAchFeePerInv + cardCount * qbCardFeePerInv;

  const stripeInvoicingRate = tier === "plus" ? 0.005 : tier === "starter" ? 0.004 : 0;
  const stripeAchBasePerInv = Math.min(5, avgInvoice * 0.008);
  const stripeCardRate = 0.029 + 0.015 * intlShare;
  const stripeCardFixed = avgInvoice > 0 ? 0.3 : 0;
  const stripeInvoicingPerInv = avgInvoice * stripeInvoicingRate;

  const stripeAchFeePerInv = stripeAchBasePerInv + stripeInvoicingPerInv;
  const stripeCardFeePerInv = avgInvoice * stripeCardRate + stripeCardFixed + stripeInvoicingPerInv;
  const stripeTotalFees = achCount * stripeAchFeePerInv + cardCount * stripeCardFeePerInv;

  const denom = grossVolume > 0 ? grossVolume : 1;
  const qbEffectiveRate = grossVolume > 0 ? (qbTotalFees / grossVolume) * 100 : 0;
  const stripeEffectiveRate = grossVolume > 0 ? (stripeTotalFees / grossVolume) * 100 : 0;

  const feeDiff = qbTotalFees - stripeTotalFees;
  const monthlySavings = Math.abs(feeDiff);
  const annualSavings = monthlySavings * 12;

  const winner = feeDiff > 0.005 ? "Stripe" : feeDiff < -0.005 ? "QuickBooks" : "Tie";
  const lowerFee = Math.min(qbTotalFees, stripeTotalFees);
  const higherFee = Math.max(qbTotalFees, stripeTotalFees);
  const baselineNet = Math.max(0, grossVolume - higherFee);

  let tone = "good";
  let verdictTitle = "Processors cost virtually the same";
  let verdictDetail = "Monthly fees differ by less than $0.01 at this volume and mix.";
  if (winner === "Stripe") {
    tone = monthlySavings >= 50 ? "good" : "warn";
    verdictTitle = "Stripe saves $" + monthlySavings.toFixed(2) + "/mo ($" + annualSavings.toFixed(0) + "/yr)";
    verdictDetail =
      "Stripe's effective rate is " +
      stripeEffectiveRate.toFixed(2) +
      "% vs. QuickBooks Payments at " +
      qbEffectiveRate.toFixed(2) +
      "%.";
  } else if (winner === "QuickBooks") {
    tone = monthlySavings >= 50 ? "good" : "warn";
    verdictTitle = "QuickBooks saves $" + monthlySavings.toFixed(2) + "/mo ($" + annualSavings.toFixed(0) + "/yr)";
    verdictDetail =
      "QuickBooks' effective rate is " +
      qbEffectiveRate.toFixed(2) +
      "% vs. Stripe at " +
      stripeEffectiveRate.toFixed(2) +
      "%.";
  }

  return {
    kpis: [
      {
        id: "monthlySavings",
        label: winner === "Tie" ? "Monthly Fee Savings" : "Monthly Savings (" + winner + ")",
        value: monthlySavings,
        format: "currency",
        highlight: true
      },
      { id: "qbTotalFees", label: "QuickBooks Monthly Fees", value: qbTotalFees, format: "currency" },
      { id: "stripeTotalFees", label: "Stripe Monthly Fees", value: stripeTotalFees, format: "currency" },
      { id: "annualSavings", label: "Annualized Savings", value: annualSavings, format: "currency" },
      { id: "qbEffectiveRate", label: "QuickBooks Effective Rate", value: qbEffectiveRate, format: "percent" },
      { id: "stripeEffectiveRate", label: "Stripe Effective Rate", value: stripeEffectiveRate, format: "percent" }
    ],
    breakdown: [
      {
        label: "Net Payout (Higher-Fee Baseline)",
        amount: baselineNet,
        share: (baselineNet / denom) * 100,
        colorKey: "net"
      },
      {
        label: (winner === "Tie" ? "Processing" : winner) + " Processing Fees",
        amount: lowerFee,
        share: (lowerFee / denom) * 100,
        colorKey: "processing"
      },
      {
        label: "Recoverable Fee Savings",
        amount: monthlySavings,
        share: (monthlySavings / denom) * 100,
        colorKey: "fee"
      }
    ],
    verdict: {
      tone: tone,
      title: verdictTitle,
      detail: verdictDetail
    }
  };
}
