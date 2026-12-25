export const meta = {
  slug: "podcast-sponsorship-cpm-revenue-calculator",
  category: "creator",
  shortTitle: "Podcast Sponsorship CPM",
  title: "Podcast Dynamic Ad & Host-Read CPM Revenue Calculator",
  metaDescription:
    "Estimate monthly podcast sponsorship revenue across pre-roll, mid-roll, and post-roll CPMs minus agency cuts and production costs (2026 US rates).",
  heroSubtitle:
    "Calculate true monthly podcast ad payout across pre-roll, mid-roll, and post-roll slots after agency commissions, fill rates, and production costs.",
  badge: "2026 US Rates",
  updatedAt: "2026-12-25",
  queuedOrder: 34,
  inputs: [
    {
      id: "downloadsPerEpisode",
      label: "30-Day Downloads per Episode",
      type: "number",
      defaultValue: 10000,
      min: 0,
      step: 100,
      help: "IAB-certified downloads within 30 days of release per new episode."
    },
    {
      id: "episodesPerMonth",
      label: "New Episodes per Month",
      type: "number",
      defaultValue: 4,
      min: 0,
      max: 60,
      step: 1
    },
    {
      id: "backCatalogDownloads",
      label: "Monthly Back-Catalog DAI Downloads",
      type: "number",
      defaultValue: 0,
      min: 0,
      step: 500,
      help: "Monthly downloads on older episodes monetized via Dynamic Ad Insertion (DAI)."
    },
    {
      id: "preRollSlots",
      label: "Pre-Roll Ad Slots / Episode",
      type: "number",
      defaultValue: 1,
      min: 0,
      max: 5,
      step: 1
    },
    {
      id: "preRollCpm",
      label: "Pre-Roll CPM",
      type: "number",
      defaultValue: 18,
      min: 0,
      step: 0.5,
      prefix: "$",
      help: "2026 US typical range: $15–$25 (host-read) or $10–$18 (DAI)."
    },
    {
      id: "midRollSlots",
      label: "Mid-Roll Ad Slots / Episode",
      type: "number",
      defaultValue: 2,
      min: 0,
      max: 6,
      step: 1
    },
    {
      id: "midRollCpm",
      label: "Mid-Roll CPM",
      type: "number",
      defaultValue: 25,
      min: 0,
      step: 0.5,
      prefix: "$",
      help: "2026 US typical range: $25–$50 (host-read) or $15–$28 (DAI)."
    },
    {
      id: "postRollSlots",
      label: "Post-Roll Ad Slots / Episode",
      type: "number",
      defaultValue: 1,
      min: 0,
      max: 5,
      step: 1
    },
    {
      id: "postRollCpm",
      label: "Post-Roll CPM",
      type: "number",
      defaultValue: 12,
      min: 0,
      step: 0.5,
      prefix: "$",
      help: "2026 US typical range: $10–$20."
    },
    {
      id: "fillRatePct",
      label: "Ad Inventory Fill Rate",
      type: "number",
      defaultValue: 100,
      min: 0,
      max: 100,
      step: 5,
      suffix: "%",
      help: "Use 100% for fully booked host-read campaigns, or 50%–80% for DAI backfill."
    },
    {
      id: "salesChannel",
      label: "Sales & Representation Cut",
      type: "select",
      defaultValue: "agency_25",
      options: [
        { value: "direct", label: "Direct Brand Deal (0% Agency Cut)" },
        { value: "agency_20", label: "Ad Sales Rep / Boutique Agency (20% Cut)" },
        { value: "agency_25", label: "Standard Podcast Agency (25% Cut)" },
        { value: "network_30", label: "Podcast Network / DAI Share (30% Cut)" },
        { value: "programmatic_40", label: "Managed Programmatic Network (40% Cut)" }
      ]
    },
    {
      id: "monthlyProductionCost",
      label: "Monthly Hosting & Production Cost",
      type: "number",
      defaultValue: 200,
      min: 0,
      step: 25,
      prefix: "$",
      help: "Monthly podcast hosting, DAI platform fees, audio editing, and studio overhead."
    },
    {
      id: "paymentProcessingFee",
      label: "Include 2.9% Card / Invoice Processing Fee",
      type: "checkbox",
      defaultValue: false,
      help: "Check if sponsors pay your invoices by credit card rather than ACH or wire."
    }
  ],
  howItWorks: {
    summary:
      "Multiplies monetized monthly downloads (in thousands) by the sum of your pre-roll, mid-roll, and post-roll CPMs, then subtracts agency or network revenue shares, optional card processing fees, and monthly production costs.",
    formulaSteps: [
      "Total Monthly Downloads = (30-Day Downloads per Episode × New Episodes) + Back-Catalog DAI Downloads",
      "Monetized Thousands = (Total Monthly Downloads × Fill Rate %) ÷ 1,000",
      "Gross Ad Revenue = Monetized Thousands × [(Pre-Roll Slots × Pre-Roll CPM) + (Mid-Roll Slots × Mid-Roll CPM) + (Post-Roll Slots × Post-Roll CPM)]",
      "Agency / Network Cut = Gross Ad Revenue × Representation Cut % (0% direct, 20%–30% agency/network, 40% programmatic)",
      "Net Monthly Revenue = Gross Ad Revenue - Agency Cut - Card Processing Fee (2.9% if checked) - Hosting & Production Cost"
    ],
    feeTable: {
      headers: ["Placement / Cut", "2026 US Benchmark", "Typical Usage & Notes"],
      rows: [
        ["Pre-Roll (15–30s)", "$18 CPM ($15–$25)", "Reads at episode start before main content"],
        ["Mid-Roll (60s)", "$25 CPM ($25–$50 host-read)", "Highest listener retention and conversion slot"],
        ["Post-Roll (15–30s)", "$12 CPM ($10–$20)", "End-of-episode call to action; lower completion rate"],
        ["Agency / Network Split", "20% – 30% of Gross", "Covers ad sales, insertion orders, and billing"],
        ["Programmatic DAI Split", "30% – 50% of Gross", "Automated backfill across hosting ad exchanges"]
      ]
    }
  },
  tips: [
    {
      title: "Anchor pricing around mid-roll host reads",
      detail:
        "Mid-roll slots regularly command $25 to $50+ CPM in 2026 because skip rates drop once listeners are invested in the episode."
    },
    {
      title: "Monetize your back catalog with DAI",
      detail:
        "Enabling dynamic ad insertion on older episodes lets you sell evergreen downloads alongside new releases instead of baking expired promo codes into MP3 files."
    },
    {
      title: "Negotiate tiered agency splits",
      detail:
        "Standard podcast agencies take 20% to 30% on deals they bring in; if you source a direct sponsor yourself, carve out a 0% or reduced 10% admin fee in your contract."
    },
    {
      title: "Request ACH or wire to save 2.9%",
      detail:
        "B2B sponsors and agencies expect net-30 ACH invoicing. Avoiding credit card payment links saves $29 per $1,000 in payout."
    }
  ],
  faqs: [
    {
      q: "How do 30-day downloads affect podcast sponsorship pricing?",
      a: "US podcast buyers typically price host-read campaigns on IAB-certified downloads achieved within 30 days of episode publication, because most direct-response conversions happen in the first month."
    },
    {
      q: "What is the difference between host-read ads and Dynamic Ad Insertion (DAI)?",
      a: "Host-read sponsorships are recorded in the creator's voice and command higher CPMs ($18–$50+), while DAI uses hosting software to swap pre-recorded or host-read spots across both new episodes and back-catalog downloads."
    },
    {
      q: "How much cut do podcast ad agencies and networks take in 2026?",
      a: "Independent podcast sales reps and agencies typically charge 20% to 30% of gross ad spend. Full-service podcast networks and automated programmatic DAI marketplaces often take 30% to 50%."
    },
    {
      q: "How many downloads do I need to get podcast sponsors?",
      a: "General-interest shows often need 5,000+ downloads per episode for agency representation, while niche B2B, finance, and tech podcasts frequently close direct flat-rate or $40+ CPM deals with 1,000 to 2,500 downloads per episode."
    }
  ],
  testCases: [
    {
      name: "Default 10k-download weekly show with 25% agency cut",
      inputs: {
        downloadsPerEpisode: 10000,
        episodesPerMonth: 4,
        backCatalogDownloads: 0,
        preRollSlots: 1,
        preRollCpm: 18,
        midRollSlots: 2,
        midRollCpm: 25,
        postRollSlots: 1,
        postRollCpm: 12,
        fillRatePct: 100,
        salesChannel: "agency_25",
        monthlyProductionCost: 200,
        paymentProcessingFee: false
      },
      expected: { kpiId: "netMonthlyRevenue", approx: 2200, tolerance: 0.05 }
    },
    {
      name: "Direct deal with DAI back-catalog, 75% fill rate, and card fee",
      inputs: {
        downloadsPerEpisode: 5000,
        episodesPerMonth: 4,
        backCatalogDownloads: 20000,
        preRollSlots: 1,
        preRollCpm: 18,
        midRollSlots: 1,
        midRollCpm: 25,
        postRollSlots: 1,
        postRollCpm: 12,
        fillRatePct: 75,
        salesChannel: "direct",
        monthlyProductionCost: 150,
        paymentProcessingFee: true
      },
      expected: { kpiId: "netMonthlyRevenue", approx: 1452.15, tolerance: 0.05 }
    },
    {
      name: "Network 30% cut at 25k downloads per episode and 80% fill",
      inputs: {
        downloadsPerEpisode: 25000,
        episodesPerMonth: 4,
        backCatalogDownloads: 0,
        preRollSlots: 1,
        preRollCpm: 18,
        midRollSlots: 1,
        midRollCpm: 25,
        postRollSlots: 0,
        postRollCpm: 12,
        fillRatePct: 80,
        salesChannel: "network_30",
        monthlyProductionCost: 400,
        paymentProcessingFee: false
      },
      expected: { kpiId: "netMonthlyRevenue", approx: 2008, tolerance: 0.05 }
    }
  ]
};

export function compute(values) {
  const downloadsPerEpisode = Math.max(0, Number(values.downloadsPerEpisode) || 0);
  const episodesPerMonth = Math.max(0, Number(values.episodesPerMonth) || 0);
  const backCatalogDownloads = Math.max(0, Number(values.backCatalogDownloads) || 0);

  const preRollSlots = Math.max(0, Number(values.preRollSlots) || 0);
  const preRollCpm = Math.max(0, Number(values.preRollCpm) || 0);
  const midRollSlots = Math.max(0, Number(values.midRollSlots) || 0);
  const midRollCpm = Math.max(0, Number(values.midRollCpm) || 0);
  const postRollSlots = Math.max(0, Number(values.postRollSlots) || 0);
  const postRollCpm = Math.max(0, Number(values.postRollCpm) || 0);

  const rawFill = Number(values.fillRatePct);
  const fillRatePct = Math.min(100, Math.max(0, Number.isFinite(rawFill) ? rawFill : 100));
  const monthlyProductionCost = Math.max(0, Number(values.monthlyProductionCost) || 0);
  const includeProcessingFee = Boolean(values.paymentProcessingFee);

  let agencyRate = 0.25;
  if (values.salesChannel === "direct") {
    agencyRate = 0;
  } else if (values.salesChannel === "agency_20") {
    agencyRate = 0.2;
  } else if (values.salesChannel === "agency_25") {
    agencyRate = 0.25;
  } else if (values.salesChannel === "network_30") {
    agencyRate = 0.3;
  } else if (values.salesChannel === "programmatic_40") {
    agencyRate = 0.4;
  }

  const totalMonthlyDownloads = downloadsPerEpisode * episodesPerMonth + backCatalogDownloads;
  const monetizedThousands = (totalMonthlyDownloads * (fillRatePct / 100)) / 1000;

  const preRollGross = monetizedThousands * preRollSlots * preRollCpm;
  const midRollGross = monetizedThousands * midRollSlots * midRollCpm;
  const postRollGross = monetizedThousands * postRollSlots * postRollCpm;

  const grossMonthlyRevenue = preRollGross + midRollGross + postRollGross;
  const agencyCut = grossMonthlyRevenue * agencyRate;
  const payoutAfterAgency = grossMonthlyRevenue - agencyCut;
  const processingFee = includeProcessingFee ? payoutAfterAgency * 0.029 : 0;

  const netMonthlyRevenue = grossMonthlyRevenue - agencyCut - processingFee - monthlyProductionCost;
  const netMargin = grossMonthlyRevenue > 0 ? (netMonthlyRevenue / grossMonthlyRevenue) * 100 : 0;
  const effectiveRpm = totalMonthlyDownloads > 0 ? netMonthlyRevenue / (totalMonthlyDownloads / 1000) : 0;

  const denom = grossMonthlyRevenue > 0 ? grossMonthlyRevenue : 1;

  let tone = "good";
  let title = "Healthy podcast sponsorship margin";
  if (grossMonthlyRevenue <= 0 || netMonthlyRevenue <= 0) {
    tone = "bad";
    title = "Unprofitable ad schedule";
  } else if (netMargin < 45) {
    tone = "warn";
    title = "Moderate net take-home";
  }

  const detail =
    grossMonthlyRevenue > 0
      ? "You keep " +
        netMargin.toFixed(1) +
        "% of gross ad spend ($" +
        effectiveRpm.toFixed(2) +
        " effective net RPM across " +
        Math.round(totalMonthlyDownloads).toLocaleString("en-US") +
        " monthly downloads)."
      : "Add episode downloads, active ad slots, or back-catalog DAI volume to model sponsorship revenue.";

  return {
    kpis: [
      {
        id: "netMonthlyRevenue",
        label: "Net Monthly Revenue",
        value: netMonthlyRevenue,
        format: "currency",
        highlight: true
      },
      {
        id: "grossMonthlyRevenue",
        label: "Gross Ad Revenue",
        value: grossMonthlyRevenue,
        format: "currency"
      },
      {
        id: "netMargin",
        label: "Net Margin",
        value: netMargin,
        format: "percent"
      },
      {
        id: "effectiveRpm",
        label: "Effective Net RPM",
        value: effectiveRpm,
        format: "currency"
      }
    ],
    breakdown: [
      {
        label: "Net Creator Payout",
        amount: Math.max(0, netMonthlyRevenue),
        share: Math.max(0, (netMonthlyRevenue / denom) * 100),
        colorKey: "net"
      },
      {
        label: "Agency / Network Cut",
        amount: agencyCut,
        share: (agencyCut / denom) * 100,
        colorKey: "fee"
      },
      {
        label: "Card Processing Fee",
        amount: processingFee,
        share: (processingFee / denom) * 100,
        colorKey: "processing"
      },
      {
        label: "Hosting & Production",
        amount: monthlyProductionCost,
        share: (monthlyProductionCost / denom) * 100,
        colorKey: "cost"
      }
    ],
    verdict: {
      tone: tone,
      title: title,
      detail: detail
    }
  };
}
