export const meta = {
  slug: "udemy-teachable-kajabi-course-profit-calculator",
  category: "creator",
  shortTitle: "Udemy vs. Teachable vs. Kajabi",
  title: "Udemy vs. Teachable vs. Kajabi Course Profit Calculator",
  metaDescription: "Compare 2026 online course net profit across Udemy (37% organic vs. 97% coupon), Teachable, and Kajabi after SaaS plans, platform cuts, and card processing fees.",
  heroSubtitle: "Compare monthly take-home pay across Udemy, Teachable, and Kajabi after revenue shares, SaaS plans, and card processing.",
  badge: "2026 US Rates",
  updatedAt: "2026-12-06",
  queuedOrder: 16,
  inputs: [
    {
      id: "platform",
      label: "Course Platform & Plan",
      type: "select",
      defaultValue: "teachable_builder_monthly",
      options: [
        { value: "udemy_organic", label: "Udemy — Organic Marketplace (37% creator share)" },
        { value: "udemy_coupon", label: "Udemy — Instructor Coupon / Link (97% creator share)" },
        { value: "teachable_starter_monthly", label: "Teachable Starter — Monthly ($39/mo + 7.5% fee)" },
        { value: "teachable_starter_annual", label: "Teachable Starter — Annual ($29/mo + 7.5% fee)" },
        { value: "teachable_builder_monthly", label: "Teachable Builder — Monthly ($89/mo + 0% fee)" },
        { value: "teachable_builder_annual", label: "Teachable Builder — Annual ($69/mo + 0% fee)" },
        { value: "teachable_growth_annual", label: "Teachable Growth — Annual ($139/mo + 0% fee)" },
        { value: "kajabi_basic_monthly", label: "Kajabi Basic — Monthly ($179/mo + 0% fee)" },
        { value: "kajabi_basic_annual", label: "Kajabi Basic — Annual ($143/mo + 0% fee)" },
        { value: "kajabi_growth_monthly", label: "Kajabi Growth — Monthly ($249/mo + 0% fee)" },
        { value: "kajabi_growth_annual", label: "Kajabi Growth — Annual ($199/mo + 0% fee)" },
        { value: "kajabi_pro_annual", label: "Kajabi Pro — Annual ($399/mo + 0% fee)" }
      ],
      help: "Select the platform and billing cadence to model; the verdict compares it against Udemy, Teachable, and Kajabi baselines."
    },
    {
      id: "coursePrice",
      label: "Course Price",
      type: "number",
      defaultValue: 99,
      min: 0,
      step: 1,
      prefix: "$"
    },
    {
      id: "monthlyEnrollments",
      label: "Monthly Course Sales",
      type: "number",
      defaultValue: 25,
      min: 0,
      step: 1,
      suffix: "sales"
    },
    {
      id: "refundRate",
      label: "Refund Rate",
      type: "number",
      defaultValue: 3,
      min: 0,
      max: 100,
      step: 0.5,
      suffix: "%"
    },
    {
      id: "marketingSpend",
      label: "Monthly Ad & Promo Spend",
      type: "number",
      defaultValue: 250,
      min: 0,
      step: 10,
      prefix: "$"
    },
    {
      id: "useNativePayments",
      label: "Use Native US Card Processing (2.7%–2.9% + $0.30)",
      type: "checkbox",
      defaultValue: true,
      help: "Uncheck to model international cards on Teachable (3.9% + $0.30) or a third-party gateway on Kajabi (+1.5% platform surcharge + 2.9% + $0.30)."
    }
  ],
  howItWorks: {
    summary: "Calculates monthly course take-home profit by subtracting refunds, platform revenue shares, fixed SaaS subscriptions, US card processing fees, and ad spend from gross enrollments.",
    formulaSteps: [
      "Gross Sales = Course Price × Monthly Course Sales",
      "Net Sales After Refunds = Gross Sales × (1 - Refund Rate / 100)",
      "Udemy Cut = Net Sales After Refunds × 63% (organic) or 3% (instructor coupon/link), with $0 SaaS and $0 extra card fee",
      "Teachable & Kajabi Fees = Monthly SaaS + (Net Sales × Platform Fee %) + (Gross Sales × Card % + Sales × $0.30)",
      "Monthly Net Profit = Net Sales After Refunds - Platform Fee - SaaS Fee - Card Processing - Ad Spend"
    ],
    feeTable: {
      headers: ["Platform & Plan", "Monthly SaaS", "Platform Cut", "US Card Fee"],
      rows: [
        ["Udemy Organic Sale", "$0", "63% (37% creator)", "Included"],
        ["Udemy Coupon / Link", "$0", "3% (97% creator)", "Included"],
        ["Teachable Starter", "$39 mo / $29 ann", "7.5% per sale", "2.9% + $0.30"],
        ["Teachable Builder", "$89 mo / $69 ann", "0%", "2.9% + $0.30"],
        ["Teachable Growth", "$189 mo / $139 ann", "0%", "2.9% + $0.30"],
        ["Kajabi Basic", "$179 mo / $143 ann", "0% (native)", "2.9% + $0.30"],
        ["Kajabi Growth", "$249 mo / $199 ann", "0% (native)", "2.8% + $0.30"],
        ["Kajabi Pro", "$499 mo / $399 ann", "0% (native)", "2.7% + $0.30"]
      ]
    }
  },
  tips: [
    {
      title: "Cross the $667/mo Teachable Builder tipping point",
      detail: "Teachable Starter saves $50/mo over Builder on monthly billing ($39 vs. $89) but charges a 7.5% transaction fee. Once gross sales pass $667/mo, upgrading to Builder saves more in fees than the subscription bump."
    },
    {
      title: "Always distribute Udemy coupons to your own audience",
      detail: "Sending your own email list or YouTube traffic to a bare Udemy link costs you 63% of revenue. Using your instructor coupon or referral URL flips your share from 37% to 97%."
    },
    {
      title: "Use Kajabi Payments to avoid third-party surcharges",
      detail: "Routing Kajabi checkouts through a separate third-party gateway triggers an extra platform fee (typically 0.5% to 2%). Native Kajabi Payments eliminates that surcharge and trims card rates down to 2.7%–2.9% + $0.30."
    },
    {
      title: "Price self-hosted courses for acquisition cost",
      detail: "Udemy brings built-in marketplace search traffic at a 63% cut, whereas Teachable and Kajabi require you to generate your own traffic. Compare Udemy's 63% fee directly against your self-hosted ad cost per enrollment."
    }
  ],
  faqs: [
    {
      q: "Why does Udemy take 63% on organic sales vs. 3% on instructor coupons?",
      a: "When a student finds your course through Udemy search, category browsing, or Udemy's own promotions, Udemy keeps 63% to fund marketplace acquisition and pays you 37%. When a student buys through your instructor coupon or referral link within the attribution window, Udemy charges only a 3% administrative/processing fee and pays you 97%."
    },
    {
      q: "Do mobile app store fees reduce Udemy instructor payouts?",
      a: "Yes. If a student buys your course via the Udemy iOS or Android app, Apple or Google deducts roughly a 30% app store fee before Udemy calculates the Net Amount on which your 37% or 97% share is paid. Udemy Business subscription pool payouts also reflect the 15% instructor pool share in 2026."
    },
    {
      q: "When does Kajabi beat Teachable financially?",
      a: "Purely on SaaS plus processing fees, Teachable Builder ($69–$89/mo) is cheaper than Kajabi Basic ($143–$179/mo) at any sales volume. Kajabi becomes more cost-effective when its built-in email marketing, funnels, community, and podcast hosting replace $100+/mo of standalone tools like ConvertKit or ClickFunnels."
    },
    {
      q: "Are card processing fees refunded when a student requests a refund?",
      a: "On Teachable Payments, Kajabi Payments, and standard Stripe accounts, the 2.7%–2.9% + $0.30 processing fee is generally not returned to merchants when a charge is refunded, so this calculator applies card processing to gross enrollments while calculating revenue share on net sales after refunds."
    }
  ],
  testCases: [
    {
      name: "Teachable Builder Monthly on $99 x 25 sales",
      inputs: {
        platform: "teachable_builder_monthly",
        coursePrice: 99,
        monthlyEnrollments: 25,
        refundRate: 3,
        marketingSpend: 250,
        useNativePayments: true
      },
      expected: { kpiId: "netProfit", approx: 1982.48, tolerance: 0.05 }
    },
    {
      name: "Udemy Organic 37% share on $50 x 20 sales",
      inputs: {
        platform: "udemy_organic",
        coursePrice: 50,
        monthlyEnrollments: 20,
        refundRate: 0,
        marketingSpend: 0,
        useNativePayments: true
      },
      expected: { kpiId: "netProfit", approx: 370.0, tolerance: 0.05 }
    },
    {
      name: "Teachable Starter Monthly with 7.5% fee on $50 x 10 sales",
      inputs: {
        platform: "teachable_starter_monthly",
        coursePrice: 50,
        monthlyEnrollments: 10,
        refundRate: 0,
        marketingSpend: 0,
        useNativePayments: true
      },
      expected: { kpiId: "netProfit", approx: 406.0, tolerance: 0.05 }
    },
    {
      name: "Kajabi Growth Annual with third-party gateway",
      inputs: {
        platform: "kajabi_growth_annual",
        coursePrice: 199,
        monthlyEnrollments: 15,
        refundRate: 2,
        marketingSpend: 300,
        useNativePayments: false
      },
      expected: { kpiId: "netProfit", approx: 2291.36, tolerance: 0.05 }
    }
  ]
};

export function compute(values) {
  const platform = String(values.platform || "teachable_builder_monthly");
  const coursePrice = Math.max(0, Number(values.coursePrice) || 0);
  const monthlyEnrollments = Math.max(0, Number(values.monthlyEnrollments) || 0);
  const refundRate = Math.min(100, Math.max(0, Number(values.refundRate) || 0));
  const marketingSpend = Math.max(0, Number(values.marketingSpend) || 0);
  const useNativePayments = values.useNativePayments !== false;

  const grossSales = coursePrice * monthlyEnrollments;
  const refundLoss = grossSales * (refundRate / 100);
  const netSalesAfterRefunds = grossSales - refundLoss;
  const txFixedFee = monthlyEnrollments > 0 ? monthlyEnrollments * 0.30 : 0;

  let saasFee = 0;
  let platformRate = 0;
  let cardRate = 0;
  let includesCardInPlatform = false;
  let planLabel = "Teachable Builder (Monthly)";

  if (platform === "udemy_organic") {
    saasFee = 0;
    platformRate = 0.63;
    includesCardInPlatform = true;
    planLabel = "Udemy Organic";
  } else if (platform === "udemy_coupon") {
    saasFee = 0;
    platformRate = 0.03;
    includesCardInPlatform = true;
    planLabel = "Udemy Coupon";
  } else if (platform === "teachable_starter_monthly") {
    saasFee = 39;
    platformRate = 0.075;
    cardRate = useNativePayments ? 0.029 : 0.039;
    planLabel = "Teachable Starter (Monthly)";
  } else if (platform === "teachable_starter_annual") {
    saasFee = 29;
    platformRate = 0.075;
    cardRate = useNativePayments ? 0.029 : 0.039;
    planLabel = "Teachable Starter (Annual)";
  } else if (platform === "teachable_builder_monthly") {
    saasFee = 89;
    platformRate = 0;
    cardRate = useNativePayments ? 0.029 : 0.039;
    planLabel = "Teachable Builder (Monthly)";
  } else if (platform === "teachable_builder_annual") {
    saasFee = 69;
    platformRate = 0;
    cardRate = useNativePayments ? 0.029 : 0.039;
    planLabel = "Teachable Builder (Annual)";
  } else if (platform === "teachable_growth_annual") {
    saasFee = 139;
    platformRate = 0;
    cardRate = useNativePayments ? 0.029 : 0.039;
    planLabel = "Teachable Growth (Annual)";
  } else if (platform === "kajabi_basic_monthly") {
    saasFee = 179;
    platformRate = useNativePayments ? 0 : 0.015;
    cardRate = 0.029;
    planLabel = "Kajabi Basic (Monthly)";
  } else if (platform === "kajabi_basic_annual") {
    saasFee = 143;
    platformRate = useNativePayments ? 0 : 0.015;
    cardRate = 0.029;
    planLabel = "Kajabi Basic (Annual)";
  } else if (platform === "kajabi_growth_monthly") {
    saasFee = 249;
    platformRate = useNativePayments ? 0 : 0.015;
    cardRate = useNativePayments ? 0.028 : 0.029;
    planLabel = "Kajabi Growth (Monthly)";
  } else if (platform === "kajabi_growth_annual") {
    saasFee = 199;
    platformRate = useNativePayments ? 0 : 0.015;
    cardRate = useNativePayments ? 0.028 : 0.029;
    planLabel = "Kajabi Growth (Annual)";
  } else if (platform === "kajabi_pro_annual") {
    saasFee = 399;
    platformRate = useNativePayments ? 0 : 0.015;
    cardRate = useNativePayments ? 0.027 : 0.029;
    planLabel = "Kajabi Pro (Annual)";
  } else {
    saasFee = 89;
    platformRate = 0;
    cardRate = useNativePayments ? 0.029 : 0.039;
  }

  const platformFee = netSalesAfterRefunds * platformRate;
  const processingFee = includesCardInPlatform ? 0 : (grossSales * cardRate) + txFixedFee;
  const platformAndSaasFee = platformFee + saasFee;
  const totalAllPlatformCosts = platformAndSaasFee + processingFee;

  const netProfit = netSalesAfterRefunds - totalAllPlatformCosts - marketingSpend;
  const netMargin = grossSales > 0 ? (netProfit / grossSales) * 100 : 0;
  const profitPerSale = monthlyEnrollments > 0 ? netProfit / monthlyEnrollments : 0;
  const denom = grossSales > 0 ? grossSales : 1;

  const udemyOrganicNet = netSalesAfterRefunds * 0.37 - marketingSpend;
  const udemyCouponNet = netSalesAfterRefunds * 0.97 - marketingSpend;
  const teachableBuilderNet = netSalesAfterRefunds - 89 - (grossSales * 0.029 + txFixedFee) - marketingSpend;
  const kajabiBasicNet = netSalesAfterRefunds - 179 - (grossSales * 0.029 + txFixedFee) - marketingSpend;

  let tone = "bad";
  let verdictTitle = "Negative monthly course profit";
  if (netMargin >= 45) {
    tone = "good";
    verdictTitle = "Strong course unit economics";
  } else if (netMargin >= 15) {
    tone = "good";
    verdictTitle = "Healthy course margin";
  } else if (netProfit > 0) {
    tone = "warn";
    verdictTitle = "Thin margin after platform & ad costs";
  }

  return {
    kpis: [
      { id: "netProfit", label: "Monthly Net Profit", value: netProfit, format: "currency", highlight: true },
      { id: "netMargin", label: "Net Profit Margin", value: netMargin, format: "percent" },
      { id: "totalPlatformCosts", label: "Platform, SaaS & Card Fees", value: totalAllPlatformCosts, format: "currency" },
      { id: "profitPerSale", label: "Net Profit per Sale", value: profitPerSale, format: "currency" }
    ],
    breakdown: [
      { label: "Net Profit", amount: Math.max(0, netProfit), share: Math.max(0, (netProfit / denom) * 100), colorKey: "net" },
      { label: "Platform & SaaS Fees", amount: platformAndSaasFee, share: (platformAndSaasFee / denom) * 100, colorKey: "fee" },
      { label: "Card Processing Fees", amount: processingFee, share: (processingFee / denom) * 100, colorKey: "processing" },
      { label: "Refunds & Ad Spend", amount: refundLoss + marketingSpend, share: ((refundLoss + marketingSpend) / denom) * 100, colorKey: "cost" }
    ],
    verdict: {
      tone: tone,
      title: verdictTitle,
      detail:
        planLabel +
        " nets $" +
        netProfit.toFixed(2) +
        "/mo (" +
        netMargin.toFixed(1) +
        "% margin) vs. $" +
        udemyOrganicNet.toFixed(0) +
        " on Udemy Organic, $" +
        udemyCouponNet.toFixed(0) +
        " on Udemy Coupon, $" +
        teachableBuilderNet.toFixed(0) +
        " on Teachable Builder ($89/mo), and $" +
        kajabiBasicNet.toFixed(0) +
        " on Kajabi Basic ($179/mo)."
    }
  };
}
