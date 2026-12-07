export const meta = {
  slug: "fiverr-seller-take-home-calculator",
  category: "freelance",
  shortTitle: "Fiverr Seller Fee Calculator",
  title: "Fiverr Seller 20% Commission & Net Payout Calculator",
  metaDescription:
    "Calculate your 2026 Fiverr net payout after the 20% commission on orders and tips, Promoted Gigs ad spend, withdrawal fees, and reverse gig pricing.",
  heroSubtitle:
    "Calculate exact Fiverr seller take-home pay after the flat 20% commission, Promoted Gigs ad spend, payout fees, and reverse target pricing.",
  badge: "2026 US Rates",
  updatedAt: "2026-12-07",
  queuedOrder: 17,
  inputs: [
    {
      id: "orderPrice",
      label: "Gig Order Price",
      type: "number",
      defaultValue: 150,
      min: 0,
      step: 1,
      prefix: "$",
      help: "Base package price plus any Gig Extras or custom offer add-ons."
    },
    {
      id: "tipAmount",
      label: "Buyer Tip",
      type: "number",
      defaultValue: 20,
      min: 0,
      step: 1,
      prefix: "$",
      help: "Fiverr applies the same 20% seller commission to buyer tips."
    },
    {
      id: "promotedSpend",
      label: "Promoted Gigs Ad Spend",
      type: "number",
      defaultValue: 12,
      min: 0,
      step: 0.5,
      prefix: "$",
      help: "Total pay-per-click ad spend attributed to winning this order."
    },
    {
      id: "directCost",
      label: "Project / Subcontractor Cost",
      type: "number",
      defaultValue: 0,
      min: 0,
      step: 1,
      prefix: "$",
      help: "Optional stock media, font licenses, API fees, or outsourced labor."
    },
    {
      id: "withdrawalMethod",
      label: "US Payout Method",
      type: "select",
      defaultValue: "paypal",
      options: [
        { value: "paypal", label: "PayPal ($0 Fiverr withdrawal fee)" },
        { value: "direct_deposit", label: "US Direct Deposit / ACH ($1.00 fee)" },
        { value: "payoneer_standard", label: "Payoneer Bank Transfer ($1.00 fee)" },
        { value: "payoneer_fast", label: "Payoneer Fast Load / 2-Hr ($3.00 fee)" }
      ],
      help: "Fiverr withdrawal fee charged when transferring cleared USD funds."
    },
    {
      id: "hoursWorked",
      label: "Hours Spent",
      type: "number",
      defaultValue: 3,
      min: 0,
      step: 0.25,
      suffix: "hrs",
      help: "Used to estimate your effective hourly rate after all Fiverr deductions."
    },
    {
      id: "targetNet",
      label: "Target Net Take-Home (Reverse Solver)",
      type: "number",
      defaultValue: 200,
      min: 0,
      step: 5,
      prefix: "$",
      help: "Calculates the gross gig price needed to clear this net amount after 20% fee, ads, costs, and payout fee."
    }
  ],
  howItWorks: {
    summary:
      "Fiverr deducts a flat 20% commission from your gross order total (including Gig Extras and tips) before subtracting Promoted Gigs PPC ad spend, direct project costs, and any US withdrawal fee. The reverse solver divides your desired net plus fixed costs by 0.80.",
    formulaSteps: [
      "Gross Order Total = Gig Order Price + Buyer Tip",
      "Fiverr Seller Commission = Gross Order Total × 0.20 (flat across all seller levels)",
      "Net Payout = Gross Order Total - Fiverr Commission - Promoted Gigs Ad Spend - Project Cost - Withdrawal Fee",
      "Reverse Gig Price = (Target Net Take-Home + Promoted Gigs Spend + Project Cost + Withdrawal Fee) ÷ 0.80"
    ],
    feeTable: {
      headers: ["Fee / Deduction", "2026 US Rate", "How It Applies"],
      rows: [
        ["Seller Commission", "20.0% flat", "Charged on gigs, extras, custom offers, and tips across all seller levels"],
        ["Promoted Gigs Ads", "Variable CPC", "Deducted from seller revenue balance per ad click"],
        ["PayPal Withdrawal", "$0.00", "Free USD transfer from Fiverr after 7- or 14-day clearance"],
        ["US Direct Deposit / Payoneer", "$1.00 - $3.00", "$1.00 standard bank/ACH transfer; $3.00 for 2-hour fast Payoneer load"],
        ["Buyer Service Fee (Buyer-Paid)", "5.5% (+$3.50 under $200)", "Paid by buyer at checkout; does not reduce seller gross payout"]
      ]
    }
  },
  tips: [
    {
      title: "Price up by 25% to offset the 20% cut",
      detail: "Dividing your target net by 0.80 means adding 25% to your desired payout—not 20%. A $100 net goal requires at least a $125 gig price."
    },
    {
      title: "Track Promoted Gigs ROAS per package",
      detail: "Because Fiverr charges Promoted Gigs on a cost-per-click basis regardless of order size, ads on $15-$30 basic tiers can wipe out margin fast."
    },
    {
      title: "Batch withdrawals or use PayPal",
      detail: "PayPal transfers carry $0 Fiverr withdrawal fee, whereas Direct Deposit ($1) or fast Payoneer ($3) should be batched rather than pulled per small order."
    },
    {
      title: "Account for 14-day clearance and US 1099 taxes",
      detail: "Standard orders clear in 14 days (7 days for Top Rated, Pro, and eligible Seller Plus plans), and US sellers owe self-employment and income taxes on net profit."
    }
  ],
  faqs: [
    {
      q: "Does Fiverr take 20% on buyer tips and Gig Extras too?",
      a: "Yes. Fiverr charges a flat 20% seller commission on the entire transaction value paid by the buyer to the seller, including base packages, Gig Extras, custom offers, rush delivery fees, and tips."
    },
    {
      q: "Does reaching Level 2 or Top Rated Seller lower Fiverr's 20% fee?",
      a: "No. Fiverr's 20% seller commission applies equally to New, Level 1, Level 2, Top Rated, and Fiverr Pro sellers. Higher levels unlock perks such as a shorter 7-day clearance period."
    },
    {
      q: "How do I reverse-calculate what to charge on Fiverr?",
      a: "Add your target net payout, expected Promoted Gigs ad spend, project costs, and withdrawal fee, then divide by 0.80. For example, to clear $200 after $12 in ads with $0 PayPal fee, charge ($200 + $12) ÷ 0.80 = $265."
    },
    {
      q: "Are Fiverr buyer service fees deducted from my seller payout?",
      a: "No. Buyers pay Fiverr's 5.5% service fee (plus a $3.50 small-order fee on orders under $200) on top of your gig price at checkout. Your 20% commission is calculated on your listed gig price and tips."
    }
  ],
  testCases: [
    {
      name: "Standard $150 gig with $20 tip and $12 Promoted Gigs spend (PayPal)",
      inputs: {
        orderPrice: 150,
        tipAmount: 20,
        promotedSpend: 12,
        directCost: 0,
        withdrawalMethod: "paypal",
        hoursWorked: 3,
        targetNet: 200
      },
      expected: { kpiId: "netPayout", approx: 124.0, tolerance: 0.01 }
    },
    {
      name: "$100 gig with Direct Deposit withdrawal and $15 combined costs",
      inputs: {
        orderPrice: 100,
        tipAmount: 0,
        promotedSpend: 10,
        directCost: 5,
        withdrawalMethod: "direct_deposit",
        hoursWorked: 2,
        targetNet: 150
      },
      expected: { kpiId: "netPayout", approx: 64.0, tolerance: 0.01 }
    },
    {
      name: "Reverse pricing solver for $200 target net with Payoneer Fast withdrawal",
      inputs: {
        orderPrice: 250,
        tipAmount: 0,
        promotedSpend: 17,
        directCost: 0,
        withdrawalMethod: "payoneer_fast",
        hoursWorked: 4,
        targetNet: 200
      },
      expected: { kpiId: "requiredGigPrice", approx: 275.0, tolerance: 0.01 }
    }
  ]
};

export function compute(values) {
  const orderPrice = Math.max(0, Number(values.orderPrice) || 0);
  const tipAmount = Math.max(0, Number(values.tipAmount) || 0);
  const promotedSpend = Math.max(0, Number(values.promotedSpend) || 0);
  const directCost = Math.max(0, Number(values.directCost) || 0);
  const hoursWorked = Math.max(0, Number(values.hoursWorked) || 0);
  const targetNet = Math.max(0, Number(values.targetNet) || 0);
  const method = String(values.withdrawalMethod || "paypal");

  let baseWithdrawalFee = 0;
  if (method === "direct_deposit" || method === "payoneer_standard") {
    baseWithdrawalFee = 1.0;
  } else if (method === "payoneer_fast") {
    baseWithdrawalFee = 3.0;
  }

  const grossTotal = orderPrice + tipAmount;
  const fiverrCommission = grossTotal * 0.2;
  const withdrawalFee = grossTotal > 0 ? baseWithdrawalFee : 0;
  const totalCosts = promotedSpend + directCost;
  const netPayout = grossTotal - fiverrCommission - totalCosts - withdrawalFee;
  const keepRate = grossTotal > 0 ? (netPayout / grossTotal) * 100 : 0;
  const effectiveHourly = hoursWorked > 0 ? netPayout / hoursWorked : 0;

  const revWithdrawalFee = targetNet > 0 ? baseWithdrawalFee : 0;
  const requiredGigPrice =
    targetNet > 0 ? (targetNet + totalCosts + revWithdrawalFee) / 0.8 : 0;

  const denom = grossTotal > 0 ? grossTotal : 1;

  let tone = "good";
  let verdictTitle = "Strong seller retention";
  let verdictDetail =
    "You keep " +
    keepRate.toFixed(1) +
    "% of gross order revenue after Fiverr's 20% cut, ad spend, and payout fees.";

  if (grossTotal <= 0) {
    tone = "warn";
    verdictTitle = "Enter a gig price";
    verdictDetail =
      "Add an order price or tip above $0 to calculate your Fiverr net payout.";
  } else if (keepRate < 55) {
    tone = "bad";
    verdictTitle = "Heavy fee & ad drag";
    verdictDetail =
      "After Fiverr's 20% fee, ads, and costs, you retain only " +
      keepRate.toFixed(1) +
      "% of gross revenue. Consider raising gig pricing toward $" +
      requiredGigPrice.toFixed(2) +
      ".";
  } else if (keepRate < 70) {
    tone = "warn";
    verdictTitle = "Moderate net retention";
    verdictDetail =
      "You keep " +
      keepRate.toFixed(1) +
      "% of gross revenue; Promoted Gigs ads or project expenses are trimming margins below 70%.";
  }

  return {
    kpis: [
      {
        id: "netPayout",
        label: "Net Payout",
        value: netPayout,
        format: "currency",
        highlight: true
      },
      {
        id: "fiverrCommission",
        label: "Fiverr 20% Fee",
        value: fiverrCommission,
        format: "currency"
      },
      {
        id: "keepRate",
        label: "Effective Keep Rate",
        value: keepRate,
        format: "percent"
      },
      {
        id: "requiredGigPrice",
        label: "Reverse Price (for Target Net)",
        value: requiredGigPrice,
        format: "currency"
      },
      {
        id: "effectiveHourly",
        label: "Effective Hourly Rate",
        value: effectiveHourly,
        format: "currency"
      }
    ],
    breakdown: [
      {
        label: "Net Payout",
        amount: Math.max(0, netPayout),
        share: Math.max(0, (netPayout / denom) * 100),
        colorKey: "net"
      },
      {
        label: "Fiverr 20% Commission",
        amount: fiverrCommission,
        share: (fiverrCommission / denom) * 100,
        colorKey: "fee"
      },
      {
        label: "Withdrawal Fee",
        amount: withdrawalFee,
        share: (withdrawalFee / denom) * 100,
        colorKey: "processing"
      },
      {
        label: "Promoted Gigs & Costs",
        amount: totalCosts,
        share: (totalCosts / denom) * 100,
        colorKey: "cost"
      }
    ],
    verdict: {
      tone: tone,
      title: verdictTitle,
      detail: verdictDetail
    }
  };
}
