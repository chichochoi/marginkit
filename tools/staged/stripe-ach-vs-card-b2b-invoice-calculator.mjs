export const meta = {
  slug: "stripe-ach-vs-card-b2b-invoice-calculator",
  category: "payments",
  shortTitle: "Stripe ACH vs Card Fees",
  title: "Stripe ACH vs. Credit Card B2B Invoice Fee Calculator",
  metaDescription:
    "Compare Stripe ACH Direct Debit (0.8% capped at $5) vs. credit card fees (2.9% + $0.30) per B2B invoice and annual retainer volume with 2026 US rates.",
  heroSubtitle:
    "Calculate exact per-invoice and annual savings when switching B2B client retainers from credit cards to Stripe ACH Direct Debit.",
  badge: "2026 US Rates",
  updatedAt: "2026-11-30",
  queuedOrder: 10,
  inputs: [
    {
      id: "invoiceAmount",
      label: "Average Invoice Amount",
      type: "number",
      defaultValue: 2500,
      min: 0,
      step: 50,
      prefix: "$",
      help: "Gross B2B invoice or monthly retainer amount billed to your client."
    },
    {
      id: "invoicesPerMonth",
      label: "Invoices per Month",
      type: "number",
      defaultValue: 8,
      min: 1,
      max: 1000,
      step: 1,
      help: "Total number of client invoices collected via Stripe each month."
    },
    {
      id: "cardMethod",
      label: "Card Payment Type",
      type: "select",
      defaultValue: "domestic",
      options: [
        { value: "domestic", label: "Domestic Online Card (2.9% + $0.30)" },
        { value: "manual", label: "Keyed / Manual Entry (3.4% + $0.30)" },
        { value: "international", label: "International Card (4.4% + $0.30)" }
      ],
      help: "Stripe's US card fee varies by online checkout, manual entry, or international cards (+1.5%)."
    },
    {
      id: "includeVerifyFee",
      label: "Include $1.50 Instant Bank Verification",
      type: "checkbox",
      defaultValue: false,
      help: "Adds Stripe's $1.50 Financial Connections fee when verifying a client's bank account."
    }
  ],
  howItWorks: {
    summary:
      "Compares Stripe's percentage-based US card fees against ACH Direct Debit's 0.8% rate capped at $5.00 per successful bank transfer.",
    formulaSteps: [
      "Card Fee per Invoice = (Invoice Amount × Card Rate) + $0.30, where Card Rate is 2.9% domestic, 3.4% keyed, or 4.4% international.",
      "ACH Fee per Invoice = min(Invoice Amount × 0.008, $5.00) + Optional $1.50 Instant Bank Verification.",
      "Annual Fee Savings = (Card Fee per Invoice − ACH Fee per Invoice) × (Invoices per Month × 12)."
    ],
    feeTable: {
      headers: ["Payment Method", "2026 Stripe US Rate", "Cap / Notes"],
      rows: [
        ["ACH Direct Debit", "0.80%", "Capped at $5.00 per payment (reached at $625)"],
        ["Financial Connections Verify", "$1.50 flat", "Optional one-time instant bank check"],
        ["Domestic Credit/Debit Card", "2.90% + $0.30", "Uncapped percentage fee on total"],
        ["Keyed / Manual Card Entry", "3.40% + $0.30", "Higher rate for card-not-present manual entry"],
        ["International Card", "4.40% + $0.30", "Base 2.9% + 1.5% cross-border surcharge"]
      ]
    }
  },
  tips: [
    {
      title: "Switch retainers over $625 to ACH",
      detail:
        "Stripe ACH caps at $5.00 once an invoice reaches $625. On a $5,000 retainer, ACH costs $5.00 (0.10%) versus $145.30 (2.91%) by domestic card."
    },
    {
      title: "Reuse verified bank mandates",
      detail:
        "The $1.50 Financial Connections verification applies only when connecting a new bank account—subsequent recurring retainer charges pay only the 0.8% ($5 max) fee."
    },
    {
      title: "Watch the $57 micro-invoice break-even",
      detail:
        "If you include a $1.50 instant verification check on a single small invoice under $57.14, domestic card processing is actually cheaper than ACH."
    },
    {
      title: "Account for 4-day ACH settlement",
      detail:
        "ACH Direct Debit typically takes up to 4 business days to clear and carries a $4.00 return fee for insufficient funds, so require ACH authorization upfront."
    }
  ],
  faqs: [
    {
      q: "At what invoice size does Stripe ACH hit the $5.00 maximum fee?",
      a: "Stripe charges 0.8% on US ACH Direct Debit payments up to a $5.00 cap. Because $5.00 / 0.008 equals $625, every invoice of $625 or more incurs a flat $5.00 ACH processing fee."
    },
    {
      q: "Does Stripe charge the $1.50 Financial Connections fee on every invoice?",
      a: "No. The $1.50 fee only applies when a customer links and verifies a bank account via Financial Connections. Once saved as a reusable payment method for recurring retainers, future debits cost only 0.8% capped at $5.00."
    },
    {
      q: "What if a client's ACH payment fails or bounces?",
      a: "If an ACH debit fails due to insufficient funds or an invalid account, Stripe assesses a $4.00 ACH return fee. ACH disputes carry a $15.00 dispute fee."
    },
    {
      q: "Can I add a credit card surcharge instead of switching clients to ACH?",
      a: "Some US states restrict or cap credit card surcharges and card networks enforce strict disclosure rules. Offering ACH as the default payment method on B2B invoices avoids surcharge compliance friction while saving 90%+ in fees."
    }
  ],
  testCases: [
    {
      name: "$2,500 domestic B2B retainer (8/mo)",
      inputs: {
        invoiceAmount: 2500,
        invoicesPerMonth: 8,
        cardMethod: "domestic",
        includeVerifyFee: false
      },
      expected: { kpiId: "annualSavings", approx: 6508.8, tolerance: 0.1 }
    },
    {
      name: "$400 invoice with instant bank verification",
      inputs: {
        invoiceAmount: 400,
        invoicesPerMonth: 5,
        cardMethod: "domestic",
        includeVerifyFee: true
      },
      expected: { kpiId: "achFeePerInvoice", approx: 4.7, tolerance: 0.05 }
    },
    {
      name: "$10,000 international card vs ACH",
      inputs: {
        invoiceAmount: 10000,
        invoicesPerMonth: 2,
        cardMethod: "international",
        includeVerifyFee: false
      },
      expected: { kpiId: "annualSavings", approx: 10447.2, tolerance: 0.1 }
    }
  ]
};

export function compute(values) {
  const invoice = Math.max(0, Number(values.invoiceAmount) || 0);
  const perMonth = Math.max(0, Number(values.invoicesPerMonth) || 0);
  const cardMethod = String(values.cardMethod || "domestic");
  const includeVerify = Boolean(values.includeVerifyFee);

  let cardRate = 0.029;
  if (cardMethod === "manual") {
    cardRate = 0.034;
  } else if (cardMethod === "international") {
    cardRate = 0.044;
  }
  const cardFixed = invoice > 0 ? 0.3 : 0;
  const cardFee = invoice * cardRate + cardFixed;

  const achBaseFee = invoice > 0 ? Math.min(invoice * 0.008, 5.0) : 0;
  const verifyFee = invoice > 0 && includeVerify ? 1.5 : 0;
  const achFee = achBaseFee + verifyFee;

  const savingsPerInvoice = cardFee - achFee;
  const annualInvoices = perMonth * 12;
  const annualVolume = invoice * annualInvoices;
  const annualSavings = savingsPerInvoice * annualInvoices;

  const achNetPerInvoice = invoice - achFee;
  const effectiveAchRate = invoice > 0 ? (achFee / invoice) * 100 : 0;
  const effectiveCardRate = invoice > 0 ? (cardFee / invoice) * 100 : 0;
  const denom = invoice > 0 ? invoice : 1;

  let tone = "good";
  let title = "Strong ACH fee advantage";
  if (savingsPerInvoice <= 0) {
    tone = "bad";
    title = "Card is cheaper on micro-invoices";
  } else if (invoice < 625) {
    tone = "warn";
    title = "Below the $625 ACH fee cap";
  }

  const detail =
    savingsPerInvoice > 0
      ? "ACH saves $" +
        savingsPerInvoice.toFixed(2) +
        " per invoice ($" +
        annualSavings.toFixed(0) +
        "/yr), cutting effective fees from " +
        effectiveCardRate.toFixed(2) +
        "% to " +
        effectiveAchRate.toFixed(2) +
        "%."
      : "With instant verification on this invoice size, card processing costs $" +
        Math.abs(savingsPerInvoice).toFixed(2) +
        " less per payment.";

  return {
    kpis: [
      { id: "annualSavings", label: "Annual Fee Savings", value: annualSavings, format: "currency", highlight: true },
      { id: "savingsPerInvoice", label: "Savings per Invoice", value: savingsPerInvoice, format: "currency" },
      { id: "achFeePerInvoice", label: "ACH Fee per Invoice", value: achFee, format: "currency" },
      { id: "cardFeePerInvoice", label: "Card Fee per Invoice", value: cardFee, format: "currency" },
      { id: "effectiveAchRate", label: "Effective ACH Rate", value: effectiveAchRate, format: "percent" },
      { id: "annualVolume", label: "Annual B2B Volume", value: annualVolume, format: "currency" }
    ],
    breakdown: [
      {
        label: "Net Payout (ACH)",
        amount: Math.max(0, achNetPerInvoice),
        share: Math.max(0, (achNetPerInvoice / denom) * 100),
        colorKey: "net"
      },
      {
        label: "ACH Direct Debit (0.8%, $5 cap)",
        amount: achBaseFee,
        share: (achBaseFee / denom) * 100,
        colorKey: "processing"
      },
      {
        label: "Instant Bank Verification",
        amount: verifyFee,
        share: (verifyFee / denom) * 100,
        colorKey: "fee"
      }
    ],
    verdict: { tone, title, detail }
  };
}
