export const meta = {
  slug: "substack-vs-beehiiv-newsletter-profit-calculator",
  category: "creator",
  shortTitle: "Substack vs. beehiiv Profit",
  title: "Substack 10% Cut vs. beehiiv Flat SaaS Profit Calculator",
  metaDescription:
    "Compare Substack's 10% + 0.7% revenue share against beehiiv's 0% fee flat SaaS tiers and solve your exact paid newsletter MRR crossover in 2026.",
  heroSubtitle:
    "Model Substack's 10% platform cut plus 0.7% Stripe Billing fee against beehiiv's 2026 flat monthly SaaS tiers to find your exact MRR breakeven point.",
  badge: "2026 US Rates",
  updatedAt: "2026-12-15",
  queuedOrder: 25,
  inputs: [
    {
      id: "paidSubscribers",
      label: "Paid Subscribers",
      type: "number",
      defaultValue: 150,
      min: 0,
      step: 1,
      help: "Active paying newsletter subscribers."
    },
    {
      id: "monthlyPrice",
      label: "Monthly Subscription Price",
      type: "number",
      defaultValue: 10,
      min: 0,
      step: 0.5,
      prefix: "$",
      help: "Effective monthly revenue per paid subscriber."
    },
    {
      id: "totalSubscribers",
      label: "Total Email List Size (Free + Paid)",
      type: "number",
      defaultValue: 5000,
      min: 0,
      step: 100,
      help: "Determines your 2026 beehiiv SaaS bracket (1k, 2.5k, 5k, 10k, 25k, 50k, 100k, or 250k)."
    },
    {
      id: "beehiivPlan",
      label: "beehiiv Plan & Billing Cycle",
      type: "select",
      defaultValue: "lite_annual",
      options: [
        { value: "lite_annual", label: "Lite — Annual Billing (0% Sub Fee)" },
        { value: "lite_monthly", label: "Lite — Monthly Billing (0% Sub Fee)" },
        { value: "pro_annual", label: "Pro — Annual Billing (0% Sub Fee, No Branding)" },
        { value: "pro_monthly", label: "Pro — Monthly Billing (0% Sub Fee, No Branding)" }
      ]
    },
    {
      id: "billingMix",
      label: "Subscriber Billing Cadence",
      type: "select",
      defaultValue: "monthly",
      options: [
        { value: "monthly", label: "100% Monthly Plans ($0.30/mo Stripe txn fee)" },
        { value: "mixed", label: "70% Monthly / 30% Annual ($0.218/mo avg txn fee)" },
        { value: "annual", label: "100% Annual Plans ($0.025/mo avg txn fee)" }
      ]
    }
  ],
  howItWorks: {
    summary:
      "Both platforms charge standard Stripe card processing (2.9% + $0.30 per transaction), so the decision hinges on Substack's 10.7% variable revenue share (10% Substack + 0.7% Stripe Billing) versus beehiiv's flat monthly SaaS fee.",
    formulaSteps: [
      "Gross MRR = Paid Subscribers × Monthly Subscription Price",
      "Stripe Processing = (Gross MRR × 2.9%) + (Paid Subscribers × Fixed Txn Fee per Month)",
      "Substack Total Fees = (Gross MRR × 10.0%) + (Gross MRR × 0.7% Billing) + Stripe Processing",
      "beehiiv Total Costs = Flat SaaS Plan Fee (by List Size) + Stripe Processing",
      "Exact Crossover MRR = beehiiv Flat Monthly SaaS Fee ÷ 0.107"
    ],
    feeTable: {
      headers: ["Cost Component", "Substack (2026)", "beehiiv Lite / Pro (2026)"],
      rows: [
        ["Platform Revenue Cut", "10.0% of gross paid revenue", "0.0% (keep 100% before Stripe)"],
        ["Stripe Recurring Billing Fee", "0.7% of gross paid revenue", "0.0% (native Stripe checkout)"],
        ["Stripe Card Processing (US)", "2.9% + $0.30 per charge", "2.9% + $0.30 per charge"],
        ["Monthly SaaS Subscription", "$0/month regardless of list size", "$49–$699/mo (scales by total list)"]
      ]
    }
  },
  tips: [
    {
      title: "Migrate right after crossing the 10.7% threshold",
      detail:
        "Because Substack's combined 10% platform fee and 0.7% Stripe Billing fee equals 10.7% of gross MRR, dividing your beehiiv SaaS plan cost by 0.107 gives the exact MRR where switching pays for itself."
    },
    {
      title: "Prune cold free subscribers before upgrading beehiiv tiers",
      detail:
        "beehiiv prices Lite and Pro plans on total active subscribers, not just paid readers. Cleaning unengaged free subscribers before crossing 2,500, 5,000, or 10,000 contacts can drop your monthly SaaS bill by $24–$80."
    },
    {
      title: "Nudge readers toward annual plans to cut $0.30 fees",
      detail:
        "On a $6/month tier, Stripe's fixed $0.30 fee consumes 5.0% of every monthly charge ($3.60/year per reader) versus just $0.30 once a year on an annual subscription."
    },
    {
      title: "Factor beehiiv Ad Network and Boosts upside separately",
      detail:
        "This calculator isolates subscription economics; if you monetize free readers via beehiiv Ad Network sponsorships or paid recommendations, your effective crossover MRR drops even lower."
    }
  ],
  faqs: [
    {
      q: "Why does Substack cost 10.7% more than beehiiv on subscription revenue?",
      a: "In addition to Substack's 10% creator revenue share, Substack accounts incur Stripe Billing's 0.7% recurring subscription fee on top of standard 2.9% + $0.30 card processing. beehiiv charges 0% platform commission and uses standard Stripe checkout without the extra 10.7% cut."
    },
    {
      q: "How is the exact MRR crossover calculated?",
      a: "Since standard Stripe processing (2.9% + $0.30 per charge) applies equally on both platforms, beehiiv beats Substack whenever 10.7% of your Gross MRR exceeds your monthly beehiiv SaaS plan fee: Crossover MRR = beehiiv Plan Cost ÷ 0.107."
    },
    {
      q: "What are beehiiv's 2026 Lite and Pro plan tiers?",
      a: "beehiiv's Free plan supports up to 2,500 subscribers without paid subscriptions. Paid subscriptions (0% fee) unlock on Lite ($49–$399/mo billed annually up to 100k subscribers) and Pro ($95–$599/mo annually up to 100k, or $869/mo up to 250k)."
    },
    {
      q: "Does moving from Substack to beehiiv affect subscriber billing?",
      a: "Both platforms connect directly to your Stripe account, allowing existing paid subscribers and active Stripe subscriptions to migrate cleanly without forcing readers to re-enter credit card details."
    }
  ],
  testCases: [
    {
      name: "150 paid subs at $10/mo on beehiiv Lite Annual (5k list)",
      inputs: {
        paidSubscribers: 150,
        monthlyPrice: 10,
        totalSubscribers: 5000,
        beehiivPlan: "lite_annual",
        billingMix: "monthly"
      },
      expected: { kpiId: "monthlySavings", approx: 65.5, tolerance: 0.05 }
    },
    {
      name: "60 paid subs at $10/mo on beehiiv Pro Monthly (5k list)",
      inputs: {
        paidSubscribers: 60,
        monthlyPrice: 10,
        totalSubscribers: 5000,
        beehiivPlan: "pro_monthly",
        billingMix: "monthly"
      },
      expected: { kpiId: "substackNet", approx: 500.4, tolerance: 0.05 }
    },
    {
      name: "Exact crossover MRR check at 5k list on Lite Annual",
      inputs: {
        paidSubscribers: 150,
        monthlyPrice: 10,
        totalSubscribers: 5000,
        beehiivPlan: "lite_annual",
        billingMix: "monthly"
      },
      expected: { kpiId: "crossoverMrr", approx: 887.85, tolerance: 0.1 }
    }
  ]
};

export function compute(values) {
  const paidSubs = Math.max(0, Number(values.paidSubscribers) || 0);
  const monthlyPrice = Math.max(0, Number(values.monthlyPrice) || 0);
  const totalSubs = Math.max(0, Number(values.totalSubscribers) || 0);
  const plan = String(values.beehiivPlan || "lite_annual");
  const billingMix = String(values.billingMix || "monthly");

  const grossMrr = paidSubs * monthlyPrice;

  const avgFixedPerSub =
    billingMix === "annual"
      ? 0.3 / 12
      : billingMix === "mixed"
        ? 0.7 * 0.3 + 0.3 * (0.3 / 12)
        : 0.3;

  const stripeVariableFee = grossMrr * 0.029;
  const stripeFixedFee = paidSubs * avgFixedPerSub;
  const stripeTotalFee = stripeVariableFee + stripeFixedFee;

  const substackPlatformFee = grossMrr * 0.1;
  const substackBillingFee = grossMrr * 0.007;
  const substackTotalFees = substackPlatformFee + substackBillingFee + stripeTotalFee;
  const substackNet = grossMrr - substackTotalFees;

  const isPro = plan === "pro_annual" || plan === "pro_monthly";
  const isAnnualSaaS = plan === "lite_annual" || plan === "pro_annual";

  let beehiivSaasFee = 0;
  if (totalSubs <= 1000) {
    beehiivSaasFee = isPro ? (isAnnualSaaS ? 95 : 109) : isAnnualSaaS ? 49 : 59;
  } else if (totalSubs <= 2500) {
    beehiivSaasFee = isPro ? (isAnnualSaaS ? 129 : 149) : isAnnualSaaS ? 69 : 79;
  } else if (totalSubs <= 5000) {
    beehiivSaasFee = isPro ? (isAnnualSaaS ? 169 : 199) : isAnnualSaaS ? 95 : 109;
  } else if (totalSubs <= 10000) {
    beehiivSaasFee = isPro ? (isAnnualSaaS ? 199 : 239) : isAnnualSaaS ? 119 : 139;
  } else if (totalSubs <= 25000) {
    beehiivSaasFee = isPro ? (isAnnualSaaS ? 299 : 349) : isAnnualSaaS ? 169 : 199;
  } else if (totalSubs <= 50000) {
    beehiivSaasFee = isPro ? (isAnnualSaaS ? 399 : 469) : isAnnualSaaS ? 249 : 299;
  } else if (totalSubs <= 100000) {
    beehiivSaasFee = isPro ? (isAnnualSaaS ? 599 : 699) : isAnnualSaaS ? 399 : 469;
  } else {
    beehiivSaasFee = isAnnualSaaS ? 869 : 999;
  }

  const beehiivTotalCost = beehiivSaasFee + stripeTotalFee;
  const beehiivNet = grossMrr - beehiivTotalCost;
  const monthlySavings = beehiivNet - substackNet;
  const crossoverMrr = beehiivSaasFee / 0.107;
  const denom = grossMrr > 0 ? grossMrr : 1;

  const beehiivWins = monthlySavings > 0.01;
  const substackWins = monthlySavings < -0.01;

  return {
    kpis: [
      {
        id: "beehiivNet",
        label: "beehiiv Net Monthly Take-Home",
        value: beehiivNet,
        format: "currency",
        highlight: beehiivWins
      },
      {
        id: "substackNet",
        label: "Substack Net Monthly Take-Home",
        value: substackNet,
        format: "currency",
        highlight: substackWins
      },
      {
        id: "monthlySavings",
        label: "Monthly Profit Edge (beehiiv vs. Substack)",
        value: monthlySavings,
        format: "currency"
      },
      {
        id: "crossoverMrr",
        label: "Exact Crossover MRR (beehiiv Wins Above)",
        value: crossoverMrr,
        format: "currency"
      },
      {
        id: "grossMrr",
        label: "Gross Monthly Subscription Revenue",
        value: grossMrr,
        format: "currency"
      }
    ],
    breakdown: [
      {
        label: "beehiiv Net Take-Home",
        amount: Math.max(0, beehiivNet),
        share: Math.max(0, (beehiivNet / denom) * 100),
        colorKey: "net"
      },
      {
        label: "beehiiv Flat SaaS Fee",
        amount: beehiivSaasFee,
        share: (beehiivSaasFee / denom) * 100,
        colorKey: "fee"
      },
      {
        label: "Stripe Card Processing",
        amount: stripeTotalFee,
        share: (stripeTotalFee / denom) * 100,
        colorKey: "processing"
      }
    ],
    verdict: {
      tone: beehiivWins ? "good" : grossMrr > 0 ? "warn" : "bad",
      title: beehiivWins
        ? "beehiiv wins by $" + monthlySavings.toFixed(2) + "/mo"
        : substackWins
          ? "Substack wins by $" + Math.abs(monthlySavings).toFixed(2) + "/mo"
          : "Exact breakeven between platforms",
      detail:
        "At $" +
        beehiivSaasFee.toFixed(0) +
        "/mo for beehiiv SaaS, your exact crossover is $" +
        crossoverMrr.toFixed(2) +
        " in monthly recurring revenue (" +
        (totalSubs > 100000 && !isPro
          ? "lists over 100k require Pro tier pricing; "
          : "") +
        "Substack charges 10.7% above Stripe checkout)."
    }
  };
}
