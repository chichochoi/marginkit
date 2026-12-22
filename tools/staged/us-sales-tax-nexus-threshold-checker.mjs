export const meta = {
  slug: "us-sales-tax-nexus-threshold-checker",
  category: "tax",
  shortTitle: "Sales Tax Nexus Checker",
  title: "US Multi-State Economic Sales Tax Nexus Checker",
  metaDescription:
    "Check US state economic sales tax nexus across $100K, $250K, $500K, and 200-transaction thresholds. Compare direct DTC vs marketplace facilitator sales for 2026.",
  heroSubtitle:
    "Test whether your direct and marketplace sales trigger 2026 US state economic nexus thresholds.",
  badge: "2026 US Rules",
  updatedAt: "2026-12-22",
  queuedOrder: 31,
  inputs: [
    {
      id: "stateRule",
      label: "State Threshold Rule Profile",
      type: "select",
      defaultValue: "fl_il_co_pa",
      options: [
        { value: "fl_il_co_pa", label: "FL / IL / CO / PA ($100K direct sales only)" },
        { value: "wa_100k_incl", label: "WA ($100K total sales incl. marketplace)" },
        { value: "va_100k_or_200_excl", label: "VA ($100K or 200 orders, direct only)" },
        { value: "nj_100k_or_200_incl", label: "NJ ($100K or 200 orders, incl. marketplace)" },
        { value: "ct_100k_and_200", label: "CT ($100K AND 200 orders, incl. marketplace)" },
        { value: "al_ms_250k", label: "AL / MS ($250K direct sales only)" },
        { value: "ca_tx_500k_incl", label: "CA / TX ($500K total sales incl. marketplace)" },
        { value: "ny_500k_and_100_incl", label: "NY ($500K AND >100 orders, incl. marketplace)" }
      ],
      help: "Select a state profile matching dollar limits, 200-order rules, and marketplace inclusion."
    },
    {
      id: "directSales",
      label: "Annual Direct DTC Sales",
      type: "number",
      defaultValue: 65000,
      min: 0,
      step: 100,
      prefix: "$",
      help: "Sales into the state via your own store (Shopify, WooCommerce, B2B/direct invoices)."
    },
    {
      id: "directOrders",
      label: "Annual Direct DTC Orders",
      type: "number",
      defaultValue: 140,
      min: 0,
      step: 1,
      help: "Separate direct transactions shipped into the state over the measurement period."
    },
    {
      id: "marketplaceSales",
      label: "Annual Marketplace Sales",
      type: "number",
      defaultValue: 85000,
      min: 0,
      step: 100,
      prefix: "$",
      help: "Sales via Amazon, eBay, Etsy, or Walmart where the platform collects and remits tax."
    },
    {
      id: "marketplaceOrders",
      label: "Annual Marketplace Orders",
      type: "number",
      defaultValue: 950,
      min: 0,
      step: 1,
      help: "Number of orders fulfilled through registered marketplace facilitators."
    },
    {
      id: "avgTaxRate",
      label: "Est. State + Local Tax Rate",
      type: "number",
      defaultValue: 7.25,
      min: 0,
      max: 15,
      step: 0.05,
      suffix: "%",
      help: "Used to estimate annual uncollected tax exposure on your direct DTC sales."
    },
    {
      id: "hasPhysicalNexus",
      label: "Physical Presence in State (FBA Inventory, Warehouse, or Staff)",
      type: "checkbox",
      defaultValue: false,
      help: "Storing inventory in a 3PL or Amazon FBA warehouse in a state generally triggers immediate physical nexus."
    }
  ],
  howItWorks: {
    summary:
      "Evaluates whether your direct and marketplace-facilitated sales cross 2026 state economic nexus dollar or transaction thresholds, and estimates annual uncollected tax exposure on direct DTC revenue.",
    formulaSteps: [
      "Qualifying Sales = Direct Sales + (Marketplace Sales if state includes facilitator sales, else $0)",
      "Qualifying Orders = Direct Orders + (Marketplace Orders if state includes facilitator sales, else 0)",
      "Economic Nexus = Sales >= Sales Threshold (plus OR/AND order rules where state still enforces a transaction test)",
      "Annual Direct Tax Exposure = Direct Sales × (Estimated State & Local Rate / 100)"
    ],
    feeTable: {
      headers: ["State / Group", "2026 Sales Threshold", "Order Threshold", "Marketplace Sales Count?"],
      rows: [
        ["FL, IL, CO, PA (plus SD, UT, KY, IA, WI, NC)", "$100,000", "None (dropped)", "Excluded in FL, IL, CO, PA"],
        ["Washington (WA)", "$100,000", "None", "Included in gross receipts"],
        ["Virginia (VA)", "$100,000", "200 orders (OR)", "Excluded if platform collects"],
        ["New Jersey (NJ)", "$100,000", "200 orders (OR)", "Included in total threshold"],
        ["Connecticut (CT)", "$100,000", "200 orders (AND)", "Included in total threshold"],
        ["Alabama (AL), Mississippi (MS)", "$250,000", "None", "Excluded if platform collects"],
        ["California (CA), Texas (TX)", "$500,000", "None", "Included in total sales"],
        ["New York (NY)", "$500,000", ">100 orders (AND)", "Included in total receipts"]
      ]
    }
  },
  tips: [
    {
      title: "Separate direct vs. marketplace volume",
      detail:
        "States like Florida, Illinois, Colorado, and Pennsylvania exclude Amazon or Etsy orders when testing your $100K limit, while California, Texas, New York, and Washington count them toward your threshold."
    },
    {
      title: "Watch out for 2026 transaction-rule repeals",
      detail:
        "Over a dozen states including Illinois (Jan 2026), Kentucky (Aug 2026), Utah (Jul 2025), and South Dakota eliminated the 200-transaction rule, easing compliance for low-AOV sellers."
    },
    {
      title: "Check physical FBA warehouse footprints",
      detail:
        "Even $5,000 in sales triggers nexus if you hold inventory in an in-state 3PL, office, or fulfillment center, overriding economic thresholds."
    },
    {
      title: "Register before collecting tax",
      detail:
        "Never charge buyers sales tax in a new state until your state sales tax permit is approved—collecting without a permit creates compliance penalties."
    }
  ],
  faqs: [
    {
      q: "If Amazon collects sales tax for me, do I still have to register?",
      a: "In states that include marketplace sales in your threshold (such as California, Texas, New York, and Washington), high Amazon volume can trigger nexus—requiring you to register and collect tax on your own Shopify/DTC site (and sometimes file zero returns)."
    },
    {
      q: "Which US states have no statewide sales tax?",
      a: "Five states—New Hampshire, Oregon, Montana, Alaska, and Delaware (NOMAD)—have no statewide sales tax, though Alaska municipalities enforce a $100,000 remote seller threshold through the Alaska Remote Seller Sales Tax Commission."
    },
    {
      q: "What measurement period do states use for the threshold?",
      a: "Most states test sales over the prior calendar year OR the current calendar year. A few (such as California and New York) use specific lookback quarters or rolling 12-month periods."
    },
    {
      q: "Do wholesale or tax-exempt sales count toward economic nexus?",
      a: "It depends on the state: some states count gross sales (including exempt and resale transactions), while others (like California and Connecticut) count only retail or taxable sales."
    }
  ],
  testCases: [
    {
      name: "FL/IL/CO/PA excludes $85K marketplace sales so $65K direct stays below $100K",
      inputs: {
        stateRule: "fl_il_co_pa",
        directSales: 65000,
        directOrders: 140,
        marketplaceSales: 85000,
        marketplaceOrders: 950,
        avgTaxRate: 7.25,
        hasPhysicalNexus: false
      },
      expected: { kpiId: "qualifyingSales", approx: 65000, tolerance: 1 }
    },
    {
      name: "WA includes marketplace sales and crosses $100K threshold at $150K",
      inputs: {
        stateRule: "wa_100k_incl",
        directSales: 65000,
        directOrders: 140,
        marketplaceSales: 85000,
        marketplaceOrders: 950,
        avgTaxRate: 9.2,
        hasPhysicalNexus: false
      },
      expected: { kpiId: "qualifyingSales", approx: 150000, tolerance: 1 }
    },
    {
      name: "NY $500K + >100 orders triggered estimates direct DTC tax exposure",
      inputs: {
        stateRule: "ny_500k_and_100_incl",
        directSales: 400000,
        directOrders: 80,
        marketplaceSales: 150000,
        marketplaceOrders: 50,
        avgTaxRate: 8.5,
        hasPhysicalNexus: false
      },
      expected: { kpiId: "directTaxExposure", approx: 34000, tolerance: 1 }
    }
  ]
};

export function compute(values) {
  const rules = {
    fl_il_co_pa: { salesLimit: 100000, orderLimit: 0, logic: "sales_only", includeMarketplace: false, label: "FL / IL / CO / PA" },
    wa_100k_incl: { salesLimit: 100000, orderLimit: 0, logic: "sales_only", includeMarketplace: true, label: "WA" },
    va_100k_or_200_excl: { salesLimit: 100000, orderLimit: 200, logic: "or", includeMarketplace: false, label: "VA" },
    nj_100k_or_200_incl: { salesLimit: 100000, orderLimit: 200, logic: "or", includeMarketplace: true, label: "NJ" },
    ct_100k_and_200: { salesLimit: 100000, orderLimit: 200, logic: "and", includeMarketplace: true, label: "CT" },
    al_ms_250k: { salesLimit: 250000, orderLimit: 0, logic: "sales_only", includeMarketplace: false, label: "AL / MS" },
    ca_tx_500k_incl: { salesLimit: 500000, orderLimit: 0, logic: "sales_only", includeMarketplace: true, label: "CA / TX" },
    ny_500k_and_100_incl: { salesLimit: 500000, orderLimit: 100, logic: "and_gt", includeMarketplace: true, label: "NY" }
  };

  const ruleKey = typeof values.stateRule === "string" && rules[values.stateRule] ? values.stateRule : "fl_il_co_pa";
  const rule = rules[ruleKey];

  const directSales = Math.max(0, Number(values.directSales) || 0);
  const directOrders = Math.max(0, Math.floor(Number(values.directOrders) || 0));
  const marketplaceSales = Math.max(0, Number(values.marketplaceSales) || 0);
  const marketplaceOrders = Math.max(0, Math.floor(Number(values.marketplaceOrders) || 0));
  const avgTaxRate = Math.min(15, Math.max(0, Number(values.avgTaxRate) || 0));
  const hasPhysicalNexus = values.hasPhysicalNexus === true || values.hasPhysicalNexus === "true";

  const qualifyingSales = rule.includeMarketplace ? directSales + marketplaceSales : directSales;
  const qualifyingOrders = rule.includeMarketplace ? directOrders + marketplaceOrders : directOrders;

  const salesThresholdPct = rule.salesLimit > 0 ? (qualifyingSales / rule.salesLimit) * 100 : 0;
  const orderThresholdPct = rule.orderLimit > 0 ? (qualifyingOrders / rule.orderLimit) * 100 : 0;
  const remainingToNexus = Math.max(0, rule.salesLimit - qualifyingSales);

  let economicTriggered = false;
  if (rule.logic === "sales_only") {
    economicTriggered = qualifyingSales >= rule.salesLimit;
  } else if (rule.logic === "or") {
    economicTriggered = qualifyingSales >= rule.salesLimit || qualifyingOrders >= rule.orderLimit;
  } else if (rule.logic === "and") {
    economicTriggered = qualifyingSales >= rule.salesLimit && qualifyingOrders >= rule.orderLimit;
  } else if (rule.logic === "and_gt") {
    economicTriggered = qualifyingSales > rule.salesLimit && qualifyingOrders > rule.orderLimit;
  }

  const nexusTriggered = hasPhysicalNexus || economicTriggered;
  const directTaxExposure = directSales * (avgTaxRate / 100);

  const totalCombined = directSales + marketplaceSales + directTaxExposure;
  const denom = totalCombined > 0 ? totalCombined : 1;

  let tone = "good";
  let title = "Below economic nexus threshold";
  let detail =
    rule.label +
    " qualifying sales are $" +
    Math.round(qualifyingSales).toLocaleString("en-US") +
    " ($" +
    Math.round(remainingToNexus).toLocaleString("en-US") +
    " below the $" +
    rule.salesLimit.toLocaleString("en-US") +
    " limit).";

  if (hasPhysicalNexus) {
    tone = "bad";
    title = "Physical nexus triggered";
    detail =
      "In-state physical presence (FBA inventory, warehouse, or staff) creates nexus regardless of sales volume. Est. direct tax exposure: $" +
      directTaxExposure.toFixed(0) +
      "/yr.";
  } else if (economicTriggered) {
    tone = "bad";
    title = "Economic nexus triggered";
    detail =
      rule.label +
      " threshold exceeded (" +
      salesThresholdPct.toFixed(0) +
      "% of dollar limit" +
      (rule.orderLimit > 0 ? ", " + orderThresholdPct.toFixed(0) + "% of order limit" : "") +
      "). Register before collecting est. $" +
      directTaxExposure.toFixed(0) +
      "/yr on direct DTC sales.";
  } else if (salesThresholdPct >= 80 || (rule.logic === "or" && orderThresholdPct >= 80)) {
    tone = "warn";
    title = "Approaching economic nexus";
    detail =
      "You are at " +
      salesThresholdPct.toFixed(0) +
      "% of the " +
      rule.label +
      " sales limit" +
      (rule.orderLimit > 0 ? " and " + orderThresholdPct.toFixed(0) + "% of the order limit" : "") +
      ". Prepare registration workflows.";
  }

  return {
    kpis: [
      {
        id: "qualifyingSales",
        label: "Qualifying State Sales",
        value: qualifyingSales,
        format: "currency",
        highlight: true
      },
      {
        id: "salesThresholdPct",
        label: "Sales Threshold Used",
        value: salesThresholdPct,
        format: "percent"
      },
      {
        id: "orderThresholdPct",
        label: rule.orderLimit > 0 ? "Order Threshold Used" : "Order Test (Not Used)",
        value: orderThresholdPct,
        format: "percent"
      },
      {
        id: "remainingToNexus",
        label: "Sales Buffer Remaining",
        value: remainingToNexus,
        format: "currency"
      },
      {
        id: "directTaxExposure",
        label: "Est. Direct DTC Tax / Yr",
        value: directTaxExposure,
        format: "currency"
      }
    ],
    breakdown: [
      {
        label: "Direct DTC Sales",
        amount: directSales,
        share: (directSales / denom) * 100,
        colorKey: nexusTriggered ? "fee" : "net"
      },
      {
        label: "Marketplace Sales (Platform Collects)",
        amount: marketplaceSales,
        share: (marketplaceSales / denom) * 100,
        colorKey: "processing"
      },
      {
        label: "Est. Direct Sales Tax Exposure",
        amount: directTaxExposure,
        share: (directTaxExposure / denom) * 100,
        colorKey: "tax"
      }
    ],
    verdict: {
      tone: tone,
      title: title,
      detail: detail
    }
  };
}
