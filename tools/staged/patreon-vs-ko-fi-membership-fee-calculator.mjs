export const meta = {
  slug: "patreon-vs-ko-fi-membership-fee-calculator",
  category: "creator",
  shortTitle: "Patreon vs. Ko-fi Fees",
  title: "Patreon vs. Ko-fi Creator Membership Fee Calculator",
  metaDescription:
    "Compare 2026 Patreon (10% Standard or Legacy) vs. Ko-fi (5% Free or $12/mo Gold) membership fees and Stripe/PayPal processing costs to maximize net payout.",
  heroSubtitle:
    "Compare monthly take-home pay, effective fee rates, and the $240/mo Ko-fi Gold break-even point across Patreon and Ko-fi.",
  badge: "2026 US Rates",
  updatedAt: "2026-12-24",
  queuedOrder: 33,
  inputs: [
    {
      id: "memberPrice",
      label: "Monthly Membership Tier Price",
      type: "number",
      defaultValue: 10,
      min: 1,
      step: 0.5,
      prefix: "$",
      help: "Average monthly recurring pledge or membership price paid per supporter."
    },
    {
      id: "memberCount",
      label: "Active Paying Members",
      type: "number",
      defaultValue: 50,
      min: 1,
      step: 1,
      help: "Total recurring supporters billed each month."
    },
    {
      id: "patreonPlan",
      label: "Patreon Plan Tier",
      type: "select",
      defaultValue: "standard_10",
      options: [
        { value: "standard_10", label: "Patreon Standard (10% — Creators post-Aug 2025)" },
        { value: "legacy_pro_8", label: "Patreon Legacy Pro (8% — Grandfathered)" },
        { value: "legacy_lite_5", label: "Patreon Legacy Lite (5% — Grandfathered)" },
        { value: "legacy_premium_12", label: "Patreon Legacy Premium (12% — Grandfathered)" }
      ]
    },
    {
      id: "kofiPlan",
      label: "Ko-fi Plan Tier",
      type: "select",
      defaultValue: "free_5",
      options: [
        { value: "free_5", label: "Ko-fi Free (5% Membership / Contributor Fee)" },
        { value: "gold_12", label: "Ko-fi Gold ($12/mo Flat, 0% Platform Fee)" },
        { value: "tips_only_0", label: "Ko-fi One-Time Tips Only (0% Fee, Contributor Off)" }
      ]
    },
    {
      id: "paymentMix",
      label: "Payment Processing Rate (US)",
      type: "select",
      defaultValue: "us_card",
      options: [
        { value: "us_card", label: "US Card / Apple Pay / US PayPal (2.9% + $0.30)" },
        { value: "intl_paypal", label: "Non-US PayPal / Cross-Border (3.9% + $0.30)" }
      ]
    },
    {
      id: "includePatreonPayoutFee",
      label: "Include Patreon US Bank Payout Fee ($0.25/mo)",
      type: "checkbox",
      defaultValue: true
    }
  ],
  howItWorks: {
    summary:
      "Calculates gross monthly membership revenue, applies each platform's 2026 US platform cut and per-transaction Stripe/PayPal processing fees, and compares net creator payouts.",
    formulaSteps: [
      "Gross Monthly Revenue = Tier Price × Active Members",
      "Payment Processing = Active Members × ((Tier Price × Processing %) + $0.30)",
      "Patreon Total Fees = (Gross Revenue × Patreon Plan %) + Processing + Payout Fee ($0.25)",
      "Ko-fi Total Fees = (Ko-fi 5% or $12/mo Gold Flat Fee) + Processing",
      "Monthly Difference = Ko-fi Net Payout - Patreon Net Payout"
    ],
    feeTable: {
      headers: ["Platform & Plan", "Platform Fee", "US Card Processing", "Notes"],
      rows: [
        ["Patreon Standard (2026)", "10.0%", "2.9% + $0.30", "Standard flat tier for new creators"],
        ["Patreon Legacy Pro / Premium", "8.0% / 12.0%", "2.9% + $0.30", "Grandfathered accounts published by Aug 4, 2025"],
        ["Ko-fi Free (Memberships)", "5.0%", "2.9% + $0.30", "5% applies to memberships, shop, or Contributor mode"],
        ["Ko-fi Gold", "$12 / month", "2.9% + $0.30", "0% platform cut; beats 5% Free above $240/mo gross"]
      ]
    }
  },
  tips: [
    {
      title: "Switch to Ko-fi Gold once you pass $240/month",
      detail:
        "Ko-fi Gold costs $12/month and drops the 5% membership fee to 0%, making it strictly cheaper than Ko-fi Free once monthly revenue exceeds $240."
    },
    {
      title: "Check Ko-fi Contributor mode on tips",
      detail:
        "New Ko-fi accounts enable Contributor mode by default, which charges 5% on one-time tips too. Toggle it off in Settings > Payment if you only take tips."
    },
    {
      title: "Steer iOS fans to mobile web sign-up",
      detail:
        "Patreon iOS in-app purchases can incur Apple's 30% App Store fee on top of platform fees. Link directly to your web checkout page from social bios."
    },
    {
      title: "Raise low-dollar tiers to $5 or more",
      detail:
        "The fixed $0.30 card fee eats 12.9% of a $3 pledge before platform fees, compared with just 5.9% on a $10 membership tier."
    }
  ],
  faqs: [
    {
      q: "What is Patreon's platform fee in 2026?",
      a: "Patreon charges a flat 10% platform fee for new creators on its Standard plan (launched August 2025), while grandfathered Legacy creators keep 5%, 8%, or 12% rates."
    },
    {
      q: "Does Ko-fi still take 0% on memberships?",
      a: "No. Ko-fi takes 0% on one-time tips only when Contributor mode is turned off, and charges 5% on memberships and shop sales unless you subscribe to Ko-fi Gold ($12/mo)."
    },
    {
      q: "Do both Patreon and Ko-fi charge Stripe or PayPal fees?",
      a: "Yes. Neither platform absorbs card processing on US payouts, so both deduct roughly 2.9% + $0.30 per US card or domestic PayPal transaction."
    },
    {
      q: "When is Patreon worth a higher fee than Ko-fi?",
      a: "Patreon's built-in podcast RSS feeds, native video hosting, and fan discovery can justify an extra 5% fee if they convert or retain more members than Ko-fi."
    }
  ],
  testCases: [
    {
      name: "50 members at $10/mo, Patreon Standard 10% vs Ko-fi Free 5%",
      inputs: {
        memberPrice: 10,
        memberCount: 50,
        patreonPlan: "standard_10",
        kofiPlan: "free_5",
        paymentMix: "us_card",
        includePatreonPayoutFee: true
      },
      expected: { kpiId: "kofiNet", approx: 445.5, tolerance: 0.05 }
    },
    {
      name: "50 members at $10/mo, Patreon Standard 10% vs Ko-fi Gold $12/mo",
      inputs: {
        memberPrice: 10,
        memberCount: 50,
        patreonPlan: "standard_10",
        kofiPlan: "gold_12",
        paymentMix: "us_card",
        includePatreonPayoutFee: true
      },
      expected: { kpiId: "monthlyDifference", approx: 38.25, tolerance: 0.05 }
    }
  ]
};

export function compute(values) {
  const memberPrice = Math.max(1, Number(values.memberPrice) || 1);
  const memberCount = Math.max(1, Math.round(Number(values.memberCount) || 1));
  const patreonPlan = String(values.patreonPlan || "standard_10");
  const kofiPlan = String(values.kofiPlan || "free_5");
  const paymentMix = String(values.paymentMix || "us_card");
  const includePayoutFee = Boolean(values.includePatreonPayoutFee);

  const grossMonthly = memberPrice * memberCount;

  const procRate = paymentMix === "intl_paypal" ? 0.039 : 0.029;
  const procFixed = 0.30;
  const processingFee = memberCount * (memberPrice * procRate + procFixed);

  const patreonRate =
    patreonPlan === "legacy_lite_5"
      ? 0.05
      : patreonPlan === "legacy_pro_8"
        ? 0.08
        : patreonPlan === "legacy_premium_12"
          ? 0.12
          : 0.10;
  const patreonPlatformFee = grossMonthly * patreonRate;
  const patreonPayoutFee = includePayoutFee && grossMonthly > 0 ? 0.25 : 0;
  const patreonTotalFees = patreonPlatformFee + processingFee + patreonPayoutFee;
  const patreonNet = grossMonthly - patreonTotalFees;

  const kofiPlatformFee =
    kofiPlan === "gold_12" ? 12 : kofiPlan === "tips_only_0" ? 0 : grossMonthly * 0.05;
  const kofiTotalFees = kofiPlatformFee + processingFee;
  const kofiNet = grossMonthly - kofiTotalFees;

  const monthlyDifference = kofiNet - patreonNet;
  const annualDifference = monthlyDifference * 12;

  const denom = grossMonthly > 0 ? grossMonthly : 1;
  const patreonEffectiveFeePct = (patreonTotalFees / denom) * 100;
  const kofiEffectiveFeePct = (kofiTotalFees / denom) * 100;

  let tone = "good";
  let title = "Ko-fi pays $" + monthlyDifference.toFixed(2) + "/mo more";
  let detail =
    "Ko-fi keeps " +
    (100 - kofiEffectiveFeePct).toFixed(1) +
    "% of gross pledges vs. " +
    (100 - patreonEffectiveFeePct).toFixed(1) +
    "% on Patreon.";

  if (monthlyDifference < -0.01) {
    tone = "warn";
    title = "Patreon pays $" + Math.abs(monthlyDifference).toFixed(2) + "/mo more";
    detail =
      "At this volume or legacy tier, Patreon keeps more net revenue ($" +
      patreonNet.toFixed(2) +
      " vs. $" +
      kofiNet.toFixed(2) +
      ").";
  } else if (Math.abs(monthlyDifference) <= 0.01) {
    tone = "good";
    title = "Payouts are tied";
    detail = "Both platforms yield virtually identical monthly take-home pay at this tier and volume.";
  } else if (kofiPlan === "free_5" && grossMonthly > 240) {
    detail += " Tip: Switching to Ko-fi Gold ($12/mo) would save an extra $" + (grossMonthly * 0.05 - 12).toFixed(2) + "/mo.";
  }

  return {
    kpis: [
      { id: "kofiNet", label: "Ko-fi Monthly Net", value: kofiNet, format: "currency", highlight: true },
      { id: "patreonNet", label: "Patreon Monthly Net", value: patreonNet, format: "currency" },
      { id: "monthlyDifference", label: "Ko-fi vs. Patreon Savings", value: monthlyDifference, format: "currency" },
      { id: "annualDifference", label: "Annual Payout Difference", value: annualDifference, format: "currency" },
      { id: "kofiEffectiveFeePct", label: "Ko-fi Effective Fee Rate", value: kofiEffectiveFeePct, format: "percent" },
      { id: "patreonEffectiveFeePct", label: "Patreon Effective Fee Rate", value: patreonEffectiveFeePct, format: "percent" }
    ],
    breakdown: [
      {
        label: "Ko-fi Net Payout",
        amount: Math.max(0, kofiNet),
        share: Math.max(0, (kofiNet / denom) * 100),
        colorKey: "net"
      },
      {
        label: "Ko-fi Platform Fee",
        amount: Math.max(0, kofiPlatformFee),
        share: Math.max(0, (kofiPlatformFee / denom) * 100),
        colorKey: "fee"
      },
      {
        label: "Stripe / PayPal Processing",
        amount: Math.max(0, processingFee),
        share: Math.max(0, (processingFee / denom) * 100),
        colorKey: "processing"
      }
    ],
    verdict: {
      tone: tone,
      title: title,
      detail: detail
    }
  };
}
