export const meta = {
  slug: "wyzant-vs-outschool-tutor-payout-calculator",
  category: "freelance",
  shortTitle: "Wyzant vs. Outschool Payout",
  title: "Wyzant vs. Outschool Online Tutor Net Payout Calculator",
  metaDescription:
    "Compare Wyzant 25% marketplace fees (0% on referrals) vs. Outschool 30% class fees, unpaid prep time, and effective hourly take-home pay in 2026.",
  heroSubtitle:
    "Compare net session payouts and true effective hourly earnings across Wyzant 1-on-1 tutoring and Outschool group classes.",
  badge: "2026 US Rates",
  updatedAt: "2027-01-01",
  queuedOrder: 41,
  inputs: [
    {
      id: "wyzantHourlyRate",
      label: "Wyzant Hourly Rate",
      type: "number",
      defaultValue: 65,
      min: 0,
      max: 500,
      step: 1,
      prefix: "$",
      help: "Your posted hourly rate on Wyzant before the platform cut."
    },
    {
      id: "wyzantReferredPct",
      label: "Wyzant Referred Student Share",
      type: "number",
      defaultValue: 0,
      min: 0,
      max: 100,
      step: 5,
      suffix: "%",
      help: "Share of hours taught to students who joined via your personal Wyzant referral link (0% tutor fee vs. 25% marketplace fee)."
    },
    {
      id: "outschoolPricePerLearner",
      label: "Outschool Price per Learner",
      type: "number",
      defaultValue: 20,
      min: 0,
      max: 500,
      step: 1,
      prefix: "$",
      help: "Your posted per-session class price charged per enrolled Outschool learner."
    },
    {
      id: "outschoolLearners",
      label: "Outschool Learners per Class",
      type: "number",
      defaultValue: 5,
      min: 0,
      max: 50,
      step: 1,
      help: "Average number of enrolled learners attending each Outschool session."
    },
    {
      id: "sessionHours",
      label: "Live Teaching Hours / Session",
      type: "number",
      defaultValue: 1,
      min: 0.25,
      max: 8,
      step: 0.25,
      suffix: "hrs",
      help: "Scheduled live instruction time per session on both platforms."
    },
    {
      id: "prepHoursPerSession",
      label: "Unpaid Prep & Admin / Session",
      type: "number",
      defaultValue: 0.5,
      min: 0,
      max: 10,
      step: 0.25,
      suffix: "hrs",
      help: "Off-clock time spent creating slides, grading, or messaging parents per session."
    },
    {
      id: "materialsCost",
      label: "Materials & Software Cost / Session",
      type: "number",
      defaultValue: 0,
      min: 0,
      max: 200,
      step: 0.5,
      prefix: "$",
      help: "Direct per-session supplies, printables, or amortized teaching software cost."
    },
    {
      id: "includeSeTax",
      label: "Reserve 14.13% US Self-Employment Tax",
      type: "checkbox",
      defaultValue: false,
      help: "Deducts the 2026 IRS Schedule SE effective rate (15.3% on 92.35% of net profit) before federal/state income tax."
    },
    {
      id: "focusPlatform",
      label: "Breakdown Chart Platform",
      type: "select",
      defaultValue: "outschool",
      options: [
        { value: "outschool", label: "Outschool (30% teacher fee)" },
        { value: "wyzant", label: "Wyzant (25% / 0% referral fee)" }
      ],
      help: "Choose which platform's gross-to-net dollar split appears in the breakdown chart."
    }
  ],
  howItWorks: {
    summary:
      "Calculates net session payouts on Wyzant and Outschool using their 2026 US educator fee schedules, then divides by total working time (live instruction plus unpaid prep) to reveal your true effective hourly rate.",
    formulaSteps: [
      "Wyzant Fee Rate = 25% × (1 − Referred Student Share / 100), so marketplace hours pay 75% and referred hours pay 100%.",
      "Outschool Gross = Price per Learner × Enrolled Learners, minus Outschool's flat 30% teacher service fee (70% payout).",
      "Pre-Tax Session Net = Gross Revenue − Platform Fee − Materials Cost.",
      "Optional SE Tax Reserve = max(0, Pre-Tax Session Net) × 0.9235 × 0.153 (14.13% effective Schedule SE rate).",
      "Effective Hourly Net = Post-Tax Session Net ÷ (Live Teaching Hours + Unpaid Prep & Admin Hours)."
    ],
    feeTable: {
      headers: ["Platform / Item", "2026 US Educator Rate", "Who Pays & Notes"],
      rows: [
        ["Wyzant Marketplace Student", "25.0% of tutor rate", "Deducted from tutor; student separately pays 9% service fee"],
        ["Wyzant Referred Student", "0.0% tutor fee", "100% rate kept when new student signs up via your referral link"],
        ["Outschool Class Enrollment", "30.0% teacher fee", "Deducted from posted class price; payouts processed via Stripe"],
        ["IRS Schedule SE Tax (1099)", "14.13% effective (optional)", "15.3% × 92.35% of net profit (before federal/state income tax)"]
      ]
    }
  },
  tips: [
    {
      title: "Use Wyzant referral links for off-platform leads",
      detail:
        "Sending your personal Wyzant referral link to new private clients drops your tutor fee from 25% to 0% while keeping Wyzant's automated billing and cancellation protection."
    },
    {
      title: "Track minimum viable group size on Outschool",
      detail:
        "Because Outschool takes 30% per learner, a $20 class needs at least 4–5 learners ($56–$70 net) to beat a $65/hr Wyzant 1-on-1 session ($48.75 net)."
    },
    {
      title: "Price around total hours, not live minutes",
      detail:
        "A 1-hour class requiring 45 minutes of curriculum prep and parent follow-up cuts your true hourly rate by 43%. Amortize prep by running recurring multi-section cohorts."
    },
    {
      title: "Set aside 1099 quarterly tax reserves",
      detail:
        "Neither Wyzant nor Outschool withholds US income or FICA taxes. Toggle the 14.13% Schedule SE reserve and add your marginal income tax bracket before spending payouts."
    }
  ],
  faqs: [
    {
      q: "Does Wyzant charge payment processing fees on top of 25%?",
      a: "No. Wyzant deducts a flat 25% platform fee from marketplace lessons (or 0% on students you refer via your referral link). Wyzant charges a separate 9% service fee directly to the student."
    },
    {
      q: "Does Outschool take 30% from the parent fee or my class price?",
      a: "Outschool's 30% teacher service fee applies only to the class price you set, meaning you receive 70% of gross enrollments. Any separate marketplace or membership fees charged to families do not reduce your 70% share."
    },
    {
      q: "When does Wyzant pay more per hour than Outschool?",
      a: "Wyzant usually wins for 1-on-1 specialized test prep or high-rate tutoring (especially with referred students at 0% fee), or when Outschool classes enroll only 1–2 learners."
    },
    {
      q: "How are Wyzant and Outschool earnings taxed in the US?",
      a: "Both platforms treat US tutors as independent contractors (1099-NEC or 1099-K depending on thresholds). Net profit is subject to 15.3% self-employment tax on 92.35% of earnings plus federal and state income tax."
    }
  ],
  testCases: [
    {
      name: "Default 5-learner Outschool vs $65 Wyzant marketplace",
      inputs: {
        wyzantHourlyRate: 65,
        wyzantReferredPct: 0,
        outschoolPricePerLearner: 20,
        outschoolLearners: 5,
        sessionHours: 1,
        prepHoursPerSession: 0.5,
        materialsCost: 0,
        includeSeTax: false,
        focusPlatform: "outschool"
      },
      expected: { kpiId: "outschoolEffectiveHourly", approx: 46.67, tolerance: 0.05 }
    },
    {
      name: "Wyzant 100% referred student vs 2-learner Outschool class",
      inputs: {
        wyzantHourlyRate: 70,
        wyzantReferredPct: 100,
        outschoolPricePerLearner: 18,
        outschoolLearners: 2,
        sessionHours: 1,
        prepHoursPerSession: 0.25,
        materialsCost: 0,
        includeSeTax: false,
        focusPlatform: "wyzant"
      },
      expected: { kpiId: "wyzantEffectiveHourly", approx: 56.0, tolerance: 0.05 }
    },
    {
      name: "Equal pre-tax net with materials cost and Schedule SE reserve",
      inputs: {
        wyzantHourlyRate: 80,
        wyzantReferredPct: 50,
        outschoolPricePerLearner: 25,
        outschoolLearners: 4,
        sessionHours: 1,
        prepHoursPerSession: 0.5,
        materialsCost: 5,
        includeSeTax: true,
        focusPlatform: "outschool"
      },
      expected: { kpiId: "outschoolSessionNet", approx: 55.82, tolerance: 0.05 }
    }
  ]
};

export function compute(values) {
  const wyzantRate = Math.max(0, Number(values.wyzantHourlyRate) || 0);
  const referredPct = Math.min(100, Math.max(0, Number(values.wyzantReferredPct) || 0));
  const outschoolPrice = Math.max(0, Number(values.outschoolPricePerLearner) || 0);
  const learners = Math.max(0, Number(values.outschoolLearners) || 0);
  const sessionHours = Math.max(0.25, Number(values.sessionHours) || 1);
  const prepHours = Math.max(0, Number(values.prepHoursPerSession) || 0);
  const materials = Math.max(0, Number(values.materialsCost) || 0);
  const includeSeTax = Boolean(values.includeSeTax);
  const focusPlatform = values.focusPlatform === "wyzant" ? "wyzant" : "outschool";

  const totalHours = sessionHours + prepHours;
  const seRate = includeSeTax ? 0.9235 * 0.153 : 0;

  const wyzantGross = wyzantRate * sessionHours;
  const wyzantFeeRate = 0.25 * (1 - referredPct / 100);
  const wyzantFee = wyzantGross * wyzantFeeRate;
  const wyzantPreTax = wyzantGross - wyzantFee - materials;
  const wyzantSeTax = wyzantPreTax > 0 ? wyzantPreTax * seRate : 0;
  const wyzantNet = wyzantPreTax - wyzantSeTax;
  const wyzantEffectiveHourly = wyzantNet / totalHours;

  const outschoolGross = outschoolPrice * learners;
  const outschoolFee = outschoolGross * 0.30;
  const outschoolPreTax = outschoolGross - outschoolFee - materials;
  const outschoolSeTax = outschoolPreTax > 0 ? outschoolPreTax * seRate : 0;
  const outschoolNet = outschoolPreTax - outschoolSeTax;
  const outschoolEffectiveHourly = outschoolNet / totalHours;

  const hourlyDiff = outschoolEffectiveHourly - wyzantEffectiveHourly;

  const focusGross = focusPlatform === "wyzant" ? wyzantGross : outschoolGross;
  const focusFee = focusPlatform === "wyzant" ? wyzantFee : outschoolFee;
  const focusSeTax = focusPlatform === "wyzant" ? wyzantSeTax : outschoolSeTax;
  const focusNet = focusPlatform === "wyzant" ? wyzantNet : outschoolNet;
  const focusFeeLabel = focusPlatform === "wyzant" ? "Wyzant Platform Fee" : "Outschool 30% Fee";
  const denom = focusGross > 0 ? focusGross : 1;

  const breakdown = [
    {
      label: "Tutor Net Take-Home",
      amount: Math.max(0, focusNet),
      share: Math.max(0, (focusNet / denom) * 100),
      colorKey: "net"
    },
    {
      label: focusFeeLabel,
      amount: focusFee,
      share: (focusFee / denom) * 100,
      colorKey: "fee"
    },
    {
      label: "Materials & Software",
      amount: materials,
      share: (materials / denom) * 100,
      colorKey: "cost"
    }
  ];

  if (includeSeTax) {
    breakdown.push({
      label: "SE Tax Reserve (14.13%)",
      amount: focusSeTax,
      share: (focusSeTax / denom) * 100,
      colorKey: "tax"
    });
  }

  const bestHourly = Math.max(outschoolEffectiveHourly, wyzantEffectiveHourly);
  const absDiff = Math.abs(hourlyDiff);
  const winnerLabel =
    absDiff < 0.01
      ? "Tie between Wyzant and Outschool"
      : hourlyDiff > 0
        ? "Outschool leads by $" + absDiff.toFixed(2) + "/hr"
        : "Wyzant leads by $" + absDiff.toFixed(2) + "/hr";

  const tone = bestHourly >= 35 ? "good" : bestHourly > 15 ? "warn" : "bad";
  const detail =
    "Outschool nets $" +
    outschoolEffectiveHourly.toFixed(2) +
    "/hr ($" +
    outschoolNet.toFixed(2) +
    "/session) vs. Wyzant at $" +
    wyzantEffectiveHourly.toFixed(2) +
    "/hr ($" +
    wyzantNet.toFixed(2) +
    "/session) across " +
    totalHours.toFixed(2) +
    " total working hrs.";

  return {
    kpis: [
      {
        id: "outschoolEffectiveHourly",
        label: "Outschool Net / Total Hr",
        value: outschoolEffectiveHourly,
        format: "currency",
        highlight: hourlyDiff >= 0
      },
      {
        id: "wyzantEffectiveHourly",
        label: "Wyzant Net / Total Hr",
        value: wyzantEffectiveHourly,
        format: "currency",
        highlight: hourlyDiff < 0
      },
      {
        id: "outschoolSessionNet",
        label: "Outschool Net / Session",
        value: outschoolNet,
        format: "currency"
      },
      {
        id: "wyzantSessionNet",
        label: "Wyzant Net / Session",
        value: wyzantNet,
        format: "currency"
      },
      {
        id: "hourlyAdvantage",
        label: "Outschool − Wyzant $/Hr",
        value: hourlyDiff,
        format: "currency"
      }
    ],
    breakdown,
    verdict: {
      tone,
      title: winnerLabel,
      detail
    }
  };
}
