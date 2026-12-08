export const meta = {
  slug: "twitch-kick-streamer-sub-payout-calculator",
  category: "creator",
  shortTitle: "Twitch vs. Kick Payout Calculator",
  title: "Twitch vs. Kick Streamer Sub Payout Calculator (2026)",
  metaDescription:
    "Compare Twitch 50/50, 60/40, and 70/30 Plus Program sub payouts against Kick's 95/5 creator split after mobile app fees and processing in 2026.",
  heroSubtitle:
    "Compare monthly net streamer payouts on Twitch (50/50 to 70/30 Plus) versus Kick's 95/5 split after mobile app store and processing fees.",
  badge: "2026 US Rates",
  updatedAt: "2026-12-08",
  queuedOrder: 18,
  inputs: [
    {
      id: "tier1Subs",
      label: "Tier 1 Paid & Gift Subs",
      type: "number",
      defaultValue: 150,
      min: 0,
      step: 1,
      help: "Monthly $5.99 Twitch / $4.99 Kick Tier 1 and community gift subscriptions"
    },
    {
      id: "tier2Subs",
      label: "Twitch Tier 2 Subs ($9.99)",
      type: "number",
      defaultValue: 10,
      min: 0,
      step: 1,
      help: "Monthly $9.99 Tier 2 subs on Twitch (modeled as $4.99 flat subs on Kick)"
    },
    {
      id: "tier3Subs",
      label: "Twitch Tier 3 Subs ($24.99)",
      type: "number",
      defaultValue: 5,
      min: 0,
      step: 1,
      help: "Monthly $24.99 Tier 3 subs on Twitch (modeled as $4.99 flat subs on Kick)"
    },
    {
      id: "primeSubs",
      label: "Twitch Prime Subs",
      type: "number",
      defaultValue: 30,
      min: 0,
      step: 1,
      help: "Amazon Prime Gaming subs on Twitch (~$2.50 US fixed payout; excluded from Plus Points)"
    },
    {
      id: "twitchSplit",
      label: "Twitch Revenue Split Tier",
      type: "select",
      defaultValue: "50",
      options: [
        { value: "50", label: "Standard Affiliate / Partner (50/50)" },
        { value: "60", label: "Plus Program Level 1 — 100+ pts (60/40)" },
        { value: "70", label: "Plus Program Level 2 — 300+ pts (70/30)" }
      ],
      help: "Plus Program requires 100 pts (60/40) or 300 pts (70/30) from recurring paid subs for 3 consecutive months"
    },
    {
      id: "mobileSharePct",
      label: "Mobile App Sub Share (%)",
      type: "number",
      defaultValue: 25,
      min: 0,
      max: 100,
      step: 1,
      suffix: "%",
      help: "Share of subs bought in iOS/Android apps ($7.99 Twitch / $6.49 Kick due to 30% app store fees)"
    },
    {
      id: "processingRatePct",
      label: "Twitch Web Processing Deduction (%)",
      type: "number",
      defaultValue: 5,
      min: 0,
      max: 20,
      step: 0.5,
      suffix: "%",
      help: "Estimated payment processing & local transaction deduction before Twitch applies its split (typically 4%–6% US web)"
    },
    {
      id: "kickEquivalentConvert",
      label: "Convert Prime Subs to Paid on Kick",
      type: "checkbox",
      defaultValue: false,
      help: "Check to assume Prime Gaming subscribers convert into $4.99 paid Kick subs"
    }
  ],
  howItWorks: {
    summary:
      "Models gross viewer spend across web and mobile app checkouts, deducts Apple/Google 30% app store commissions and web payment processing, then compares Twitch's 50/50, 60/40, or 70/30 net split (plus fixed Prime payouts) against Kick's 95/5 creator split.",
    formulaSteps: [
      "Twitch Web Net Pool = Paid Web Gross ($5.99 T1 / $9.99 T2 / $24.99 T3) × (1 - Processing Rate)",
      "Twitch Mobile Net Pool = Paid Mobile Gross ($7.99 T1 / $12.99 T2 / $32.99 T3) × (1 - 0.30 App Store Fee)",
      "Twitch Net Payout = ((Twitch Web Net Pool + Twitch Mobile Net Pool) × Split Tier) + (Prime Subs × $2.50)",
      "Kick Net Payout = Kick Paid Subs × $4.99 × 0.95 (Kick retains 5% for Stripe payout and platform processing; mobile buyers pay $6.49)"
    ],
    feeTable: {
      headers: ["Platform & Tier", "US Web / Mobile Price", "Creator Split / Payout"],
      rows: [
        ["Twitch Standard (Tier 1)", "$5.99 web / $7.99 mobile", "50% of net revenue (~$2.85 web)"],
        ["Twitch Plus Level 1 (100+ pts)", "$5.99 web / $7.99 mobile", "60% of net revenue (~$3.41 web)"],
        ["Twitch Plus Level 2 (300+ pts)", "$5.99 web / $7.99 mobile", "70% of net revenue (~$3.98 web)"],
        ["Twitch Prime Gaming Sub", "Included with Prime", "~$2.50 fixed US payout (no split)"],
        ["Kick Standard Subscription", "$4.99 web / $6.49 mobile", "95% of $4.99 base ($4.74 per sub)"]
      ]
    }
  },
  tips: [
    {
      title: "Direct mobile viewers to web checkout",
      detail:
        "Apple and Google charge 30% on in-app subscriptions, raising Tier 1 prices to $7.99 on Twitch and $6.49 on Kick without paying you more. Pinning a browser sub link saves viewers $1.50–$2.00 per month."
    },
    {
      title: "Track recurring Plus Points separately from gifts",
      detail:
        "On Twitch, Tier 1, 2, and 3 recurring paid subs earn 1, 2, and 6 Plus Points toward the 100-point (60/40) and 300-point (70/30) thresholds, whereas gifted and Prime subs do not count toward qualification."
    },
    {
      title: "Don't overlook Prime Gaming retention",
      detail:
        "Even though Kick pays $4.74 vs. Twitch's ~$2.85–$3.98 on Tier 1 subs, heavy Prime Gaming audiences and Tier 2/3 supporters can make Twitch more lucrative at 60/40 or 70/30 splits."
    },
    {
      title: "Plan for Stripe payouts and US 1099 taxes",
      detail:
        "Kick settles via Stripe with no minimum payout threshold (weekly for verified creators, monthly for standard), while Twitch pays around the 15th once you clear $50. Reserve 25%–30% of net payouts for US self-employment and income taxes."
    }
  ],
  faqs: [
    {
      q: "How much does a streamer make per $5.99 Twitch sub in 2026?",
      a: "On the standard 50/50 Affiliate or Partner split, a $5.99 US web Tier 1 sub nets roughly $2.80 to $3.00 after payment processing deductions. Creators in the Plus Program earn around $3.41 at 60/40 (100+ Plus Points) and ~$3.98 at 70/30 (300+ Plus Points)."
    },
    {
      q: "How does Kick's 95/5 subscription split actually pay out?",
      a: "Kick charges $4.99 on web for a standard channel subscription, retains 5% (~$0.25) to cover processing and infrastructure, and pays the creator 95% (~$4.74 per sub) directly through Stripe Connect."
    },
    {
      q: "Do creators earn more when viewers subscribe on the iOS or Android app?",
      a: "No. Both Twitch ($7.99) and Kick ($6.49) raise mobile app prices solely to pass through the 30% Apple App Store and Google Play fees. Your net creator payout stays tied to the standard web baseline."
    },
    {
      q: "Why did Twitch remove the $100,000 cap on the 70/30 split?",
      a: "Twitch lifted the $100,000 annual net revenue cap on its Plus Program Level 2 tier so qualifying Affiliates and Partners who maintain 300+ Plus Points for three consecutive months keep the 70/30 split on all eligible subscription revenue."
    }
  ],
  testCases: [
    {
      name: "Standard 50/50 Twitch Affiliate vs. Kick (150 T1, 10 T2, 5 T3, 30 Prime)",
      inputs: {
        tier1Subs: 150,
        tier2Subs: 10,
        tier3Subs: 5,
        primeSubs: 30,
        twitchSplit: "50",
        mobileSharePct: 25,
        processingRatePct: 5,
        kickEquivalentConvert: false
      },
      expected: { kpiId: "twitchNetPayout", approx: 605.86, tolerance: 0.25 }
    },
    {
      name: "Kick 95/5 payout on 165 paid subs (150 T1 + 10 T2 + 5 T3)",
      inputs: {
        tier1Subs: 150,
        tier2Subs: 10,
        tier3Subs: 5,
        primeSubs: 30,
        twitchSplit: "50",
        mobileSharePct: 25,
        processingRatePct: 5,
        kickEquivalentConvert: false
      },
      expected: { kpiId: "kickNetPayout", approx: 782.18, tolerance: 0.25 }
    },
    {
      name: "Plus Program 70/30 Partner with Prime & Tier 2/3 mix",
      inputs: {
        tier1Subs: 200,
        tier2Subs: 50,
        tier3Subs: 20,
        primeSubs: 100,
        twitchSplit: "70",
        mobileSharePct: 20,
        processingRatePct: 5,
        kickEquivalentConvert: false
      },
      expected: { kpiId: "twitchNetPayout", approx: 1703.88, tolerance: 0.5 }
    }
  ]
};

export function compute(values) {
  const tier1 = Math.max(0, Math.round(Number(values.tier1Subs) || 0));
  const tier2 = Math.max(0, Math.round(Number(values.tier2Subs) || 0));
  const tier3 = Math.max(0, Math.round(Number(values.tier3Subs) || 0));
  const prime = Math.max(0, Math.round(Number(values.primeSubs) || 0));

  const rawSplit = Number(values.twitchSplit);
  const splitPct = rawSplit === 70 ? 70 : rawSplit === 60 ? 60 : 50;
  const splitFrac = splitPct / 100;

  const mobilePct = Math.min(100, Math.max(0, Number(values.mobileSharePct) || 0));
  const mobileShare = mobilePct / 100;
  const webShare = 1 - mobileShare;

  const procPct = Math.min(20, Math.max(0, Number(values.processingRatePct) || 0));
  const procFrac = procPct / 100;

  const convertPrimeToKick = Boolean(values.kickEquivalentConvert);

  // Twitch 2026 US pricing & net revenue pool
  const twitchPaidWebGross = (tier1 * 5.99 + tier2 * 9.99 + tier3 * 24.99) * webShare;
  const twitchPaidMobileGross = (tier1 * 7.99 + tier2 * 12.99 + tier3 * 32.99) * mobileShare;

  const twitchWebProcessing = twitchPaidWebGross * procFrac;
  const twitchWebNet = twitchPaidWebGross - twitchWebProcessing;

  const twitchMobileStoreFee = twitchPaidMobileGross * 0.3;
  const twitchMobileNet = twitchPaidMobileGross - twitchMobileStoreFee;

  const twitchPaidNetPool = twitchWebNet + twitchMobileNet;
  const twitchPaidPayout = twitchPaidNetPool * splitFrac;
  const twitchPlatformCut = twitchPaidNetPool * (1 - splitFrac);

  // US Prime Gaming fixed net payout (~$2.50/sub)
  const twitchPrimePayout = prime * 2.5;
  const twitchNetPayout = twitchPaidPayout + twitchPrimePayout;
  const twitchEcosystemGross = twitchPaidWebGross + twitchPaidMobileGross + twitchPrimePayout;

  // Kick 2026 US pricing & 95/5 split ($4.99 flat web tier; $6.49 mobile covers store overhead)
  const kickSubCount = tier1 + tier2 + tier3 + (convertPrimeToKick ? prime : 0);
  const kickWebBaseGross = kickSubCount * 4.99;
  const kickNetPayout = kickWebBaseGross * 0.95;
  const kickTotalViewerSpend = kickSubCount * (webShare * 4.99 + mobileShare * 6.49);

  const payoutDiff = kickNetPayout - twitchNetPayout;
  const twitchEffectiveRate = twitchEcosystemGross > 0 ? (twitchNetPayout / twitchEcosystemGross) * 100 : 0;
  const kickEffectiveRate = kickTotalViewerSpend > 0 ? (kickNetPayout / kickTotalViewerSpend) * 100 : 0;

  const denom = twitchEcosystemGross > 0 ? twitchEcosystemGross : 1;
  const plusPointsEstimate = tier1 + tier2 * 2 + tier3 * 6;

  let tone = "warn";
  let verdictTitle = "Platforms pay nearly the same";
  let verdictDetail =
    "Estimated monthly difference is under $25. Your estimated Plus Points ceiling (assuming recurring paid subs) is " +
    plusPointsEstimate +
    " pts.";

  if (payoutDiff >= 25) {
    tone = "good";
    verdictTitle = "Kick pays $" + payoutDiff.toFixed(2) + "/mo more";
    verdictDetail =
      "Kick's 95/5 split outperforms your " +
      splitPct +
      "/" +
      (100 - splitPct) +
      " Twitch setup by $" +
      payoutDiff.toFixed(2) +
      "/mo (assuming paid subs convert to $4.99 Kick subs).";
  } else if (payoutDiff <= -25) {
    tone = "good";
    verdictTitle = "Twitch pays $" + Math.abs(payoutDiff).toFixed(2) + "/mo more";
    verdictDetail =
      "Your " +
      splitPct +
      "/" +
      (100 - splitPct) +
      " Twitch split, Tier 2/3 pricing, and " +
      prime +
      " Prime subs beat Kick's flat $4.99 tier by $" +
      Math.abs(payoutDiff).toFixed(2) +
      "/mo.";
  }

  return {
    kpis: [
      { id: "twitchNetPayout", label: "Twitch Net Payout", value: twitchNetPayout, format: "currency", highlight: true },
      { id: "kickNetPayout", label: "Kick Net Payout", value: kickNetPayout, format: "currency", highlight: true },
      { id: "payoutAdvantage", label: "Kick vs. Twitch Difference", value: payoutDiff, format: "currency" },
      { id: "twitchEffectiveRate", label: "Twitch Take-Home % of Gross", value: twitchEffectiveRate, format: "percent" },
      { id: "kickEffectiveRate", label: "Kick Take-Home % of Gross", value: kickEffectiveRate, format: "percent" }
    ],
    breakdown: [
      {
        label: "Twitch Creator Net Payout",
        amount: twitchNetPayout,
        share: (twitchNetPayout / denom) * 100,
        colorKey: "net"
      },
      {
        label: "Twitch Platform Cut",
        amount: twitchPlatformCut,
        share: (twitchPlatformCut / denom) * 100,
        colorKey: "fee"
      },
      {
        label: "Mobile App Store Fees (30%)",
        amount: twitchMobileStoreFee,
        share: (twitchMobileStoreFee / denom) * 100,
        colorKey: "cost"
      },
      {
        label: "Twitch Web Processing & Tax",
        amount: twitchWebProcessing,
        share: (twitchWebProcessing / denom) * 100,
        colorKey: "processing"
      }
    ],
    verdict: {
      tone: tone,
      title: verdictTitle,
      detail: verdictDetail
    }
  };
}
