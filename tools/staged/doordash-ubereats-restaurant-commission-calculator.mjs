export const meta = {
  slug: "doordash-ubereats-restaurant-commission-calculator",
  category: "ecommerce",
  shortTitle: "DoorDash & Uber Eats Margin",
  title: "DoorDash & Uber Eats Restaurant Commission Margin Calculator",
  metaDescription:
    "Calculate 2026 DoorDash and Uber Eats restaurant commissions (15%-30%), food and packaging costs, net profit, and the menu markup needed to keep dine-in margins.",
  heroSubtitle:
    "Compare DoorDash and Uber Eats tier commissions, food and packaging costs, and the menu price markup required to match your dine-in profit.",
  badge: "2026 US Rates",
  updatedAt: "2026-12-09",
  queuedOrder: 19,
  inputs: [
    {
      id: "dineInPrice",
      label: "In-Store Menu Subtotal",
      type: "number",
      defaultValue: 40,
      min: 1,
      step: 0.5,
      prefix: "$",
      help: "Base in-store menu price of the order before sales tax and driver tip."
    },
    {
      id: "menuMarkupPct",
      label: "Delivery Menu Markup (%)",
      type: "number",
      defaultValue: 15,
      min: 0,
      max: 100,
      step: 1,
      suffix: "%",
      help: "Percentage added to app menu prices compared with your dine-in menu."
    },
    {
      id: "platformTier",
      label: "Platform & Commission Tier",
      type: "select",
      defaultValue: "dd_plus",
      options: [
        { value: "dd_basic", label: "DoorDash Basic — 15% Delivery" },
        { value: "dd_plus", label: "DoorDash Plus — 25% Delivery (DashPass)" },
        { value: "dd_premier", label: "DoorDash Premier — 30% Delivery" },
        { value: "ue_lite", label: "Uber Eats Lite — 20% Delivery" },
        { value: "ue_plus", label: "Uber Eats Plus — 25% Standard Delivery" },
        { value: "ue_plus_one", label: "Uber Eats Plus — 30% Uber One Order" },
        { value: "ue_premium", label: "Uber Eats Premium — 30% Delivery" },
        { value: "dd_pickup", label: "DoorDash Pickup — 6% Commission" },
        { value: "ue_pickup", label: "Uber Eats Pickup — 7% In-Store / 10% Marked Up" }
      ]
    },
    {
      id: "foodCostPct",
      label: "Food & Beverage Cost (% of In-Store Price)",
      type: "number",
      defaultValue: 30,
      min: 0,
      max: 100,
      step: 0.5,
      suffix: "%",
      help: "Your ingredient cost as a share of the in-store menu price (does not rise when you mark up app prices)."
    },
    {
      id: "packagingCost",
      label: "To-Go Packaging & Utensils",
      type: "number",
      defaultValue: 1.5,
      min: 0,
      step: 0.1,
      prefix: "$"
    },
    {
      id: "promoDiscountPct",
      label: "Merchant-Funded Promo / Ads (%)",
      type: "number",
      defaultValue: 0,
      min: 0,
      max: 50,
      step: 0.5,
      suffix: "%",
      help: "Optional BOGO, item discounts, or sponsored listing spend paid by your restaurant."
    },
    {
      id: "dineInProcessingPct",
      label: "In-Store POS Card Fee (% Baseline)",
      type: "number",
      defaultValue: 2.6,
      min: 0,
      max: 10,
      step: 0.1,
      suffix: "%",
      help: "Baseline card processing fee for dine-in orders (app marketplace commissions already include card processing)."
    }
  ],
  howItWorks: {
    summary:
      "Applies 2026 DoorDash and Uber Eats tier commissions to your marked-up delivery subtotal, subtracts fixed ingredient and packaging costs, and solves for the menu markup needed to keep dine-in contribution dollars intact.",
    formulaSteps: [
      "Delivery Subtotal = In-Store Subtotal × (1 + Delivery Menu Markup %)",
      "Platform Commission = Delivery Subtotal × Tier Rate (15%–30% delivery; 6%–10% pickup)",
      "Food Cost ($) = In-Store Subtotal × Food Cost % (fixed regardless of app markup)",
      "Delivery Net Contribution = Delivery Subtotal - Platform Commission - Promo Spend - Food Cost - Packaging Cost",
      "Break-Even Markup % = [((In-Store Subtotal - In-Store Card Fee + Packaging Cost) / (1 - Total App Fee %)) / In-Store Subtotal] - 1"
    ],
    feeTable: {
      headers: ["Platform & Tier", "Commission Rate", "2026 US Marketplace Notes"],
      rows: [
        ["DoorDash Basic", "15% Delivery / 6% Pickup", "Smallest delivery radius; excludes DashPass subscribers"],
        ["DoorDash Plus", "25% Delivery / 6% Pickup", "Includes DashPass access and expanded delivery radius"],
        ["DoorDash Premier", "30% Delivery / 6% Pickup", "Maximum in-app placement, DashPass, and promo perks"],
        ["Uber Eats Lite", "20% Delivery / 7%-10% Pickup", "Basic search visibility; excludes Uber One subscribers"],
        ["Uber Eats Plus", "25% Standard / 30% Uber One", "Standard orders bill 25%; Uber One member orders bill 30%"],
        ["Uber Eats Premium", "30% Delivery / 7%-10% Pickup", "Top visibility, Uber One included, and ad-match eligibility"]
      ]
    }
  },
  tips: [
    {
      title: "Base food cost on in-store price, not app price",
      detail:
        "Marking up a $40 order by 20% to $48 adds $8 of revenue without increasing your $12 ingredient cost, so markup dollars carry high leverage."
    },
    {
      title: "Price Uber Eats pickup at parity",
      detail:
        "Uber Eats charges 7% on pickup orders when your menu matches in-store prices, but raises the pickup fee to 10% if prices are marked up or unverified."
    },
    {
      title: "Account for Uber One volume on Plus",
      detail:
        "On Uber Eats Plus, standard orders carry a 25% fee while Uber One member orders jump to 30%, raising your blended effective commission."
    },
    {
      title: "Trim low-margin items from delivery menus",
      detail:
        "High-COGS steaks, seafood, and bulky low-ticket items lose money fastest at 25%–30% commission; feature high-margin sides, bundles, and combos instead."
    }
  ],
  faqs: [
    {
      q: "Do DoorDash and Uber Eats charge extra credit card processing fees?",
      a: "No. Standard US marketplace tiers on both DoorDash (Basic, Plus, Premier) and Uber Eats (Lite, Plus, Premium) bundle payment processing into the commission percentage, unless a local fee-cap law requires an itemized processing line."
    },
    {
      q: "Why does Uber Eats Plus sometimes charge 30% instead of 25%?",
      a: "Under Uber Eats Plus pricing, standard marketplace orders incur a 25% commission, while orders placed by Uber One subscribers are billed at 30%. Check your monthly statement to see what share of orders come from Uber One members."
    },
    {
      q: "How much should a restaurant mark up DoorDash and Uber Eats prices?",
      a: "Most restaurants mark up delivery menus by 15% to 35% depending on their commission tier and packaging cost. Use the Markup to Match Dine-In metric above to find the exact percentage that preserves your dollar profit per ticket."
    },
    {
      q: "Are DoorDash and Uber Eats pickup orders worth enabling?",
      a: "Yes. DoorDash charges 6% on pickup orders across all tiers, and Uber Eats charges 7% if you keep validated in-store pricing (10% if marked up), making pickup far more profitable than 25%–30% delivery."
    }
  ],
  testCases: [
    {
      name: "DoorDash Plus 25% with 15% markup on $40 order",
      inputs: {
        dineInPrice: 40,
        menuMarkupPct: 15,
        platformTier: "dd_plus",
        foodCostPct: 30,
        packagingCost: 1.5,
        promoDiscountPct: 0,
        dineInProcessingPct: 2.6
      },
      expected: { kpiId: "netProfit", approx: 21.0, tolerance: 0.05 }
    },
    {
      name: "Uber Eats Premier 30% with 20% markup and 5% promo on $50 order",
      inputs: {
        dineInPrice: 50,
        menuMarkupPct: 20,
        platformTier: "ue_premium",
        foodCostPct: 32,
        packagingCost: 2.0,
        promoDiscountPct: 5,
        dineInProcessingPct: 2.6
      },
      expected: { kpiId: "netProfit", approx: 21.0, tolerance: 0.05 }
    },
    {
      name: "Uber Eats Pickup parity 7% on $30 order",
      inputs: {
        dineInPrice: 30,
        menuMarkupPct: 0,
        platformTier: "ue_pickup",
        foodCostPct: 30,
        packagingCost: 0.5,
        promoDiscountPct: 0,
        dineInProcessingPct: 2.6
      },
      expected: { kpiId: "netProfit", approx: 18.4, tolerance: 0.05 }
    }
  ]
};

export function compute(values) {
  const dineInPrice = Math.max(0, Number(values.dineInPrice) || 0);
  const menuMarkupPct = Math.max(0, Number(values.menuMarkupPct) || 0);
  const foodCostPct = Math.max(0, Math.min(100, Number(values.foodCostPct) || 0));
  const packagingCost = Math.max(0, Number(values.packagingCost) || 0);
  const promoDiscountPct = Math.max(0, Math.min(90, Number(values.promoDiscountPct) || 0));
  const dineInProcessingPct = Math.max(0, Math.min(20, Number(values.dineInProcessingPct) || 0));
  const tier = String(values.platformTier || "dd_plus");

  const tierRates = {
    dd_basic: 0.15,
    dd_plus: 0.25,
    dd_premier: 0.3,
    ue_lite: 0.2,
    ue_plus: 0.25,
    ue_plus_one: 0.3,
    ue_premium: 0.3,
    dd_pickup: 0.06,
    ue_pickup: menuMarkupPct > 0 ? 0.1 : 0.07
  };

  const commissionRate = tierRates[tier] !== undefined ? tierRates[tier] : 0.25;
  const promoRate = promoDiscountPct / 100;

  const deliverySubtotal = dineInPrice * (1 + menuMarkupPct / 100);
  const commissionFee = deliverySubtotal * commissionRate;
  const promoFee = deliverySubtotal * promoRate;
  const totalPlatformFee = commissionFee + promoFee;

  const foodCost = dineInPrice * (foodCostPct / 100);
  const totalCogs = foodCost + packagingCost;

  const netProfit = deliverySubtotal - totalPlatformFee - totalCogs;
  const netMargin = deliverySubtotal > 0 ? (netProfit / deliverySubtotal) * 100 : 0;

  const dineInCardFee = dineInPrice * (dineInProcessingPct / 100);
  const dineInProfit = dineInPrice - foodCost - dineInCardFee;
  const profitDiff = netProfit - dineInProfit;

  const breakEvenCommissionRate = tier === "ue_pickup" ? 0.1 : commissionRate;
  const totalTakeRate = Math.min(0.95, breakEvenCommissionRate + promoRate);
  let requiredMarkupPct = 0;
  if (dineInPrice > 0) {
    const zeroMarkupRate = tier === "ue_pickup" ? 0.07 : commissionRate;
    const parityZeroMarkupProfit =
      dineInPrice * (1 - zeroMarkupRate - promoRate) - foodCost - packagingCost;
    if (parityZeroMarkupProfit >= dineInProfit) {
      requiredMarkupPct = 0;
    } else {
      const targetSubtotal = (dineInPrice - dineInCardFee + packagingCost) / (1 - totalTakeRate);
      requiredMarkupPct = Math.max(0, (targetSubtotal / dineInPrice - 1) * 100);
    }
  }

  const denom = deliverySubtotal > 0 ? deliverySubtotal : 1;
  const breakdown = [
    {
      label: "Net Contribution",
      amount: Math.max(0, netProfit),
      share: Math.max(0, (netProfit / denom) * 100),
      colorKey: "net"
    },
    {
      label: "Platform Commission",
      amount: commissionFee,
      share: (commissionFee / denom) * 100,
      colorKey: "fee"
    },
    {
      label: "Food & Packaging",
      amount: totalCogs,
      share: (totalCogs / denom) * 100,
      colorKey: "cost"
    }
  ];
  if (promoFee > 0) {
    breakdown.splice(2, 0, {
      label: "Promo & Ad Spend",
      amount: promoFee,
      share: (promoFee / denom) * 100,
      colorKey: "processing"
    });
  }

  let tone = "good";
  let title = "Delivery margin matches dine-in";
  let detail =
    "Your " +
    menuMarkupPct.toFixed(0) +
    "% markup offsets app commissions, leaving $" +
    netProfit.toFixed(2) +
    " (" +
    netMargin.toFixed(1) +
    "% margin) per order.";

  if (netProfit <= 0) {
    tone = "bad";
    title = "Losing money per delivery order";
    detail =
      "This order loses $" +
      Math.abs(netProfit).toFixed(2) +
      " after app fees, food, and packaging. Raise app prices by " +
      requiredMarkupPct.toFixed(1) +
      "% to match dine-in profit.";
  } else if (profitDiff < -1 && netMargin >= 20) {
    tone = "warn";
    title = "Profitable, but trails dine-in";
    detail =
      "You net $" +
      netProfit.toFixed(2) +
      " per order, which is $" +
      Math.abs(profitDiff).toFixed(2) +
      " below dine-in. A " +
      requiredMarkupPct.toFixed(1) +
      "% markup restores dollar parity.";
  } else if (profitDiff < -1) {
    tone = "bad";
    title = "Compressed delivery margin";
    detail =
      "Net contribution is " +
      netMargin.toFixed(1) +
      "% ($" +
      netProfit.toFixed(2) +
      "), trailing dine-in by $" +
      Math.abs(profitDiff).toFixed(2) +
      ". Aim for a " +
      requiredMarkupPct.toFixed(1) +
      "% markup or lower tier.";
  }

  return {
    kpis: [
      {
        id: "netProfit",
        label: "Delivery Net Contribution",
        value: netProfit,
        format: "currency",
        highlight: true
      },
      {
        id: "netMargin",
        label: "Delivery Net Margin",
        value: netMargin,
        format: "percent"
      },
      {
        id: "commissionFee",
        label: "App Commission + Promo",
        value: totalPlatformFee,
        format: "currency"
      },
      {
        id: "requiredMarkup",
        label: "Markup to Match Dine-In",
        value: requiredMarkupPct,
        format: "percent"
      },
      {
        id: "profitDiff",
        label: "Profit vs. In-Store Order",
        value: profitDiff,
        format: "currency"
      }
    ],
    breakdown,
    verdict: {
      tone,
      title,
      detail
    }
  };
}
