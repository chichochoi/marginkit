export const meta = {
  slug: "influencer-ugc-brand-deal-pricing-calculator",
  category: "creator",
  shortTitle: "UGC & Brand Deal Pricing",
  title: "UGC Creator & Influencer Brand Deal Rate Calculator",
  metaDescription:
    "Price UGC videos and sponsored posts with 2026 US rates for base production, 3/6/12-month usage rights, paid ad whitelisting, and exclusivity.",
  heroSubtitle:
    "Quote profitable UGC and sponsored content packages by layering base production, usage licensing, whitelisting, and category exclusivity.",
  badge: "2026 US Rates",
  updatedAt: "2026-12-27",
  queuedOrder: 36,
  inputs: [
    {
      id: "baseRate",
      label: "Base Fee per Deliverable",
      type: "number",
      defaultValue: 500,
      min: 0,
      step: 25,
      prefix: "$",
      help: "Creative production rate for 1 organic UGC video or post (before ad rights)."
    },
    {
      id: "deliverables",
      label: "Number of Deliverables",
      type: "number",
      defaultValue: 3,
      min: 1,
      max: 50,
      step: 1,
      help: "Total videos, hooks, or static assets included in the brand package."
    },
    {
      id: "bundleDiscountPct",
      label: "Multi-Asset Bundle Discount",
      type: "number",
      defaultValue: 10,
      min: 0,
      max: 50,
      step: 1,
      suffix: "%",
      help: "Applied automatically to base production when quoting 2 or more deliverables."
    },
    {
      id: "usageRights",
      label: "Paid Ad Usage Rights",
      type: "select",
      defaultValue: "0.5",
      options: [
        { value: "0", label: "Organic Only (+0% — No paid ads)" },
        { value: "0.5", label: "3-Month Paid Usage (+50%)" },
        { value: "1.0", label: "6-Month Paid Usage (+100%)" },
        { value: "1.5", label: "12-Month Paid Usage (+150%)" },
        { value: "2.5", label: "Perpetual Buyout (+250%)" }
      ],
      help: "Licensing fee allowing the brand to run your content as paid Meta/TikTok ads."
    },
    {
      id: "whitelistingMonths",
      label: "Whitelisting / Spark Ads",
      type: "select",
      defaultValue: "1",
      options: [
        { value: "0", label: "No Whitelisting (+0%)" },
        { value: "1", label: "1 Month Whitelisting (+25%)" },
        { value: "3", label: "3 Months Whitelisting (+60%)" },
        { value: "6", label: "6 Months Whitelisting (+100%)" }
      ],
      help: "Brand runs paid ads directly through your creator handle."
    },
    {
      id: "exclusivityMonths",
      label: "Category Exclusivity",
      type: "select",
      defaultValue: "0",
      options: [
        { value: "0", label: "No Exclusivity (+0%)" },
        { value: "1", label: "30-Day Exclusivity (+25%)" },
        { value: "3", label: "90-Day Exclusivity (+50%)" },
        { value: "6", label: "6-Month Exclusivity (+100%)" }
      ],
      help: "Blocks you from working with competing brands during the contract window."
    },
    {
      id: "rawFootage",
      label: "Include Raw Unedited Footage (+30%)",
      type: "checkbox",
      defaultValue: false,
      help: "Adds 30% of discounted base fee for unedited clips and project files."
    },
    {
      id: "agencyFeePct",
      label: "Manager / Platform Commission",
      type: "number",
      defaultValue: 0,
      min: 0,
      max: 50,
      step: 1,
      suffix: "%",
      help: "Talent agency cut (typically 15%–20%) or creator marketplace fee."
    },
    {
      id: "productionCosts",
      label: "Props, Editing & Shoot Costs",
      type: "number",
      defaultValue: 75,
      min: 0,
      step: 10,
      prefix: "$",
      help: "Out-of-pocket expenses not reimbursed by the client."
    },
    {
      id: "taxReservePct",
      label: "US 1099 Tax Reserve",
      type: "number",
      defaultValue: 25,
      min: 0,
      max: 50,
      step: 1,
      suffix: "%",
      help: "Quarterly tax set-aside for self-employment and federal/state income tax."
    }
  ],
  howItWorks: {
    summary:
      "Calculates a bundled base production fee, applies 2026 US creator licensing multipliers for paid usage, whitelisting, exclusivity, and raw footage, then deducts manager cuts, shoot costs, and 1099 tax reserves.",
    formulaSteps: [
      "Discounted Base = (Base Fee × Deliverables) × (1 - Bundle Discount % if Deliverables ≥ 2)",
      "Licensing Add-Ons = Discounted Base × (Usage % + Whitelisting % + Exclusivity % + Raw Footage %)",
      "Total Brand Quote = Discounted Base + Licensing Add-Ons",
      "Pre-Tax Profit = Total Brand Quote - (Total Brand Quote × Manager Fee %) - Shoot Costs",
      "Net Take-Home = Pre-Tax Profit × (1 - Tax Reserve %)"
    ],
    feeTable: {
      headers: ["Deal Component", "2026 US Standard", "Pricing Rationale"],
      rows: [
        ["Paid Ad Usage (3 / 6 / 12 mo)", "+50% / +100% / +150%", "Compensates for ad spend scaling beyond organic reach"],
        ["Whitelisting / Spark Ads", "+25% to +100%", "Monetizes your handle's trust and audience pixel data"],
        ["Category Exclusivity", "+25% to +100%", "Offsets lost revenue from turning away rival brands"],
        ["Raw Footage Buyout", "+30% to +50%", "Lets brands remix new hooks and cutdowns indefinitely"]
      ]
    }
  },
  tips: [
    {
      title: "Never give perpetual usage rights for free",
      detail:
        "If a brand requests 'in perpetuity' paid ad rights, price it at +250% or cap the license to 3–6 months with a paid renewal option."
    },
    {
      title: "Separate base creative from ad licensing",
      detail:
        "Itemizing base production separately from usage and whitelisting lets brands trim scope—such as dropping exclusivity—instead of haggling down your creative rate."
    },
    {
      title: "Sell 3-hook UGC bundles",
      detail:
        "Recording 3 opening hooks for the same body video takes minimal extra shoot time and lifts total package value even with a 10% bundle discount."
    },
    {
      title: "Require 50% upfront on custom shoots",
      detail:
        "Collect a 50% non-refundable deposit before filming and retain licensing rights until the final invoice clears Net-15 or Net-30."
    }
  ],
  faqs: [
    {
      q: "How much should a US UGC creator charge per video in 2026?",
      a: "Entry-level US UGC creators typically quote $150–$300 per organic video, while experienced direct-response creators charge $400–$800+ per base video before adding paid usage or whitelisting fees."
    },
    {
      q: "What is the difference between usage rights and whitelisting?",
      a: "Usage rights allow a brand to run your video as an ad from the brand's own ad account. Whitelisting (or TikTok Spark Ads) lets the brand promote the ad directly through your creator handle and profile."
    },
    {
      q: "How should I price category exclusivity?",
      a: "Charge 25% for a 30-day block, 50% for 90 days, and 100% for 6 months—scaled higher if the category represents your primary source of sponsorships."
    },
    {
      q: "Are UGC brand deals subject to 1099 self-employment tax?",
      a: "Yes. US brands issue Form 1099-NEC for payments of $600 or more (or higher reporting thresholds where applicable), and creators owe 15.3% self-employment tax plus federal and state income tax on net profit."
    }
  ],
  testCases: [
    {
      name: "3-video UGC bundle with 3-mo usage & 1-mo whitelisting",
      inputs: {
        baseRate: 500,
        deliverables: 3,
        bundleDiscountPct: 10,
        usageRights: "0.5",
        whitelistingMonths: "1",
        exclusivityMonths: "0",
        rawFootage: false,
        agencyFeePct: 0,
        productionCosts: 75,
        taxReservePct: 25
      },
      expected: { kpiId: "totalQuote", approx: 2362.5, tolerance: 0.05 }
    },
    {
      name: "Single hero post with 12-mo usage, 3-mo whitelist, 90d exclusivity & 20% manager",
      inputs: {
        baseRate: 800,
        deliverables: 1,
        bundleDiscountPct: 0,
        usageRights: "1.5",
        whitelistingMonths: "3",
        exclusivityMonths: "3",
        rawFootage: true,
        agencyFeePct: 20,
        productionCosts: 100,
        taxReservePct: 25
      },
      expected: { kpiId: "netTakeHome", approx: 1797, tolerance: 0.05 }
    }
  ]
};

export function compute(values) {
  const baseRate = Math.max(0, Number(values.baseRate) || 0);
  const deliverables = Math.max(1, Math.round(Number(values.deliverables) || 1));
  const bundleDiscountPct = Math.max(0, Math.min(50, Number(values.bundleDiscountPct) || 0));
  const usageMultiplier = Math.max(0, Number(values.usageRights) || 0);

  const wlKey = String(values.whitelistingMonths || "0");
  const whitelistMultiplier =
    wlKey === "6" ? 1.0 : wlKey === "3" ? 0.6 : wlKey === "1" ? 0.25 : 0;

  const exKey = String(values.exclusivityMonths || "0");
  const exclusivityMultiplier =
    exKey === "6" ? 1.0 : exKey === "3" ? 0.5 : exKey === "1" ? 0.25 : 0;

  const rawMultiplier = values.rawFootage ? 0.3 : 0;
  const agencyFeePct = Math.max(0, Math.min(50, Number(values.agencyFeePct) || 0));
  const productionCosts = Math.max(0, Number(values.productionCosts) || 0);
  const taxReservePct = Math.max(0, Math.min(50, Number(values.taxReservePct) || 0));

  const grossBase = baseRate * deliverables;
  const discountedBase =
    deliverables >= 2 ? grossBase * (1 - bundleDiscountPct / 100) : grossBase;

  const totalMultiplier =
    usageMultiplier + whitelistMultiplier + exclusivityMultiplier + rawMultiplier;
  const licensingAddOns = discountedBase * totalMultiplier;
  const totalQuote = discountedBase + licensingAddOns;

  const agencyFee = totalQuote * (agencyFeePct / 100);
  const preTaxProfit = totalQuote - agencyFee - productionCosts;
  const taxReserve = preTaxProfit > 0 ? preTaxProfit * (taxReservePct / 100) : 0;
  const netTakeHome = preTaxProfit - taxReserve;
  const effectivePerAsset = totalQuote / deliverables;
  const netMargin = totalQuote > 0 ? (netTakeHome / totalQuote) * 100 : 0;

  const denom = totalQuote > 0 ? totalQuote : 1;

  const tone =
    netTakeHome > 0 && netMargin >= 55
      ? "good"
      : netTakeHome > 0 && netMargin >= 35
        ? "warn"
        : "bad";

  const title =
    tone === "good"
      ? "Strong creator deal margin"
      : tone === "warn"
        ? "Moderate deal take-home"
        : "Underpriced brand package";

  const detail =
    "Quote $" +
    totalQuote.toFixed(0) +
    " total ($" +
    effectivePerAsset.toFixed(0) +
    "/asset incl. licensing) to net $" +
    netTakeHome.toFixed(0) +
    " after fees, costs, and " +
    taxReservePct +
    "% tax reserve.";

  return {
    kpis: [
      {
        id: "totalQuote",
        label: "Recommended Quote",
        value: totalQuote,
        format: "currency",
        highlight: true
      },
      {
        id: "netTakeHome",
        label: "Net Creator Take-Home",
        value: netTakeHome,
        format: "currency"
      },
      {
        id: "licensingAddOns",
        label: "Licensing & Rights Value",
        value: licensingAddOns,
        format: "currency"
      },
      {
        id: "effectivePerAsset",
        label: "Effective Rate / Asset",
        value: effectivePerAsset,
        format: "currency"
      },
      {
        id: "netMargin",
        label: "Net Take-Home Margin",
        value: netMargin,
        format: "percent"
      }
    ],
    breakdown: [
      {
        label: "Net Creator Take-Home",
        amount: Math.max(0, netTakeHome),
        share: Math.max(0, (netTakeHome / denom) * 100),
        colorKey: "net"
      },
      {
        label: "1099 Tax Reserve",
        amount: taxReserve,
        share: (taxReserve / denom) * 100,
        colorKey: "tax"
      },
      {
        label: "Manager / Platform Fee",
        amount: agencyFee,
        share: (agencyFee / denom) * 100,
        colorKey: "fee"
      },
      {
        label: "Shoot & Production Costs",
        amount: productionCosts,
        share: (productionCosts / denom) * 100,
        colorKey: "cost"
      }
    ],
    verdict: { tone, title, detail }
  };
}
