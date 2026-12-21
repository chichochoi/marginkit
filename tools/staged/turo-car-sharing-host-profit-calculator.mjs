export const meta = {
  slug: "turo-car-sharing-host-profit-calculator",
  category: "freelance",
  shortTitle: "Turo Host Profit Calculator",
  title: "Turo Host Plan Net Payout, Depreciation & ROI Calculator",
  metaDescription:
    "Compare Turo 90/80/70 and legacy 85/75/60 host plans in 2026. Calculate net monthly payout, depreciation, damage responsibility, and cash ROI.",
  heroSubtitle:
    "Model true monthly car-sharing profit and cash-on-cash ROI across Turo US Earnings Plans after loan, insurance, maintenance, and depreciation.",
  badge: "2026 US Rates",
  updatedAt: "2026-12-21",
  queuedOrder: 30,
  inputs: [
    {
      id: "dailyRate",
      label: "Daily Rental Rate",
      type: "number",
      defaultValue: 75,
      min: 0,
      step: 1,
      prefix: "$",
      help: "Average trip price per booked day before Turo guest fees."
    },
    {
      id: "bookedDays",
      label: "Booked Days per Month",
      type: "number",
      defaultValue: 18,
      min: 0,
      max: 31,
      step: 1,
      suffix: "days",
      help: "Typical active listings book 15 to 22 days per month (50% to 73% utilization)."
    },
    {
      id: "monthlyExtras",
      label: "Monthly Delivery & Extras",
      type: "number",
      defaultValue: 120,
      min: 0,
      step: 5,
      prefix: "$",
      help: "Delivery fees and paid Extras (child seats, coolers, prepaid fuel); subject to host share."
    },
    {
      id: "protectionPlan",
      label: "Turo Host Plan",
      type: "select",
      defaultValue: "80",
      options: [
        { value: "90", label: "90% More Earnings ($2,750 damage resp.)" },
        { value: "85", label: "85% Legacy Plan ($1,625 deductible)" },
        { value: "80", label: "80% Balanced Plan ($1,500 damage resp.)" },
        { value: "75", label: "75% Legacy Plan ($250 deductible)" },
        { value: "70", label: "70% More Peace of Mind ($250 damage resp.)" },
        { value: "60", label: "60% Legacy Plan ($0 deductible)" }
      ],
      help: "2026 US Earnings Plans use 90/80/70 tiers; 85/75/60 reflect legacy protection tiers."
    },
    {
      id: "monthlyLoanPayment",
      label: "Monthly Auto Loan / Lease",
      type: "number",
      defaultValue: 480,
      min: 0,
      step: 10,
      prefix: "$",
      help: "Monthly vehicle financing or lease payment; enter $0 if owned outright."
    },
    {
      id: "monthlyInsurance",
      label: "Monthly Auto Insurance",
      type: "number",
      defaultValue: 180,
      min: 0,
      step: 5,
      prefix: "$",
      help: "Monthly commercial fleet or car-sharing-friendly personal auto policy."
    },
    {
      id: "maintenancePerDay",
      label: "Maintenance & Wash ($/booked day)",
      type: "number",
      defaultValue: 9,
      min: 0,
      step: 0.5,
      prefix: "$",
      help: "Reserve per rental day for oil changes, tires, brakes, detailing, and supplies."
    },
    {
      id: "depreciationMonthly",
      label: "Monthly Depreciation",
      type: "number",
      defaultValue: 220,
      min: 0,
      step: 10,
      prefix: "$",
      help: "Estimated monthly resale value decline from rental mileage and aging."
    },
    {
      id: "vehicleEquityOrCash",
      label: "Cash Invested / Down Payment",
      type: "number",
      defaultValue: 6000,
      min: 0,
      step: 500,
      prefix: "$",
      help: "Down payment, vehicle cash equity, and upfront prep used to compute annual ROI."
    },
    {
      id: "annualDamageReserve",
      label: "Reserve 25% of Damage Responsibility per Year",
      type: "checkbox",
      defaultValue: false,
      help: "Sets aside 1/12th of 25% of your plan's damage responsibility each month for minor claims."
    }
  ],
  howItWorks: {
    summary:
      "Multiplies gross trip, delivery, and Extras revenue by your Turo host share, then subtracts auto financing, insurance, per-day maintenance, depreciation, and optional damage reserve.",
    formulaSteps: [
      "Gross Trip Revenue = (Daily Rental Rate × Booked Days) + Monthly Delivery & Extras",
      "Turo Host Payout = Gross Trip Revenue × Host Share % (60% to 90% depending on plan)",
      "Variable & Fixed Costs = Auto Loan + Insurance + (Maintenance/Day × Booked Days) + Depreciation + Monthly Damage Reserve",
      "Monthly Net Profit = Turo Host Payout - Variable & Fixed Costs",
      "Annualized Cash ROI = ((Monthly Net Profit × 12) ÷ Cash Invested) × 100"
    ],
    feeTable: {
      headers: ["Turo Plan (US)", "Host Share", "Turo Cut", "Damage Responsibility"],
      rows: [
        ["More Earnings (2026)", "90%", "10%", "$2,750 per incident"],
        ["Balanced (2026)", "80%", "20%", "$1,500 per incident"],
        ["More Peace of Mind (2026)", "70%", "30%", "$250 per incident"],
        ["Legacy 85 Plan", "85%", "15%", "$1,625 deductible"],
        ["Legacy 75 Plan", "75%", "25%", "$250 deductible"],
        ["Legacy 60 Plan", "60%", "40%", "$0 deductible"]
      ]
    }
  },
  tips: [
    {
      title: "Run the $12,500 plan break-even check",
      detail:
        "Under 2026 US Earnings Plans, each 10% jump in host share adds $1,250 in damage responsibility. If a car earns over $12,500 in trip revenue between claims, the 90% plan usually beats 80%."
    },
    {
      title: "Separate cash flow from depreciation",
      detail:
        "If you include a full monthly loan payment and full depreciation together, remember loan principal builds equity while depreciation reflects market value loss."
    },
    {
      title: "Price Extras and delivery to absorb host share",
      detail:
        "Turo applies your host share to delivery fees and Extras (like child seats and prepaid fuel), whereas approved reimbursements for tolls, tickets, and smoking fees pay out at 100%."
    },
    {
      title: "Compare seasonal utilization before financing",
      detail:
        "Model both peak summer months (22–26 days) and slow shoulder months (10–14 days) so fixed loan and insurance bills do not wipe out full-year ROI."
    }
  ],
  faqs: [
    {
      q: "What are the Turo US host protection plans in 2026?",
      a: "Turo streamlined US host options into three core Earnings Plans: More Peace of Mind (70% host share, $250 damage responsibility), Balanced (80% host share, $1,500 damage responsibility), and More Earnings (90% host share, $2,750 damage responsibility), all with up to $750,000 in third-party liability coverage. Legacy bookings may still reference 60%, 75%, or 85% plans."
    },
    {
      q: "When is the 90% plan better than the 75% or 70% plan?",
      a: "Going from 70% to 90% gives you an extra 20% of gross trip revenue in exchange for $2,500 more in per-incident damage responsibility ($2,750 vs. $250). That breaks even at $12,500 in gross trip revenue per claim—so higher-revenue, lower-claim cars usually net more on 90%."
    },
    {
      q: "Does Turo take its percentage out of reimbursements?",
      a: "No. Your host share percentage applies to the base trip price, delivery fees, and paid Extras. Approved post-trip reimbursements such as tolls, parking tickets, fuel replacement, and cleaning or smoking fees are reimbursed at 100%."
    },
    {
      q: "How should I estimate depreciation for a Turo vehicle?",
      a: "Check current wholesale or private-party values for your exact make and model with 15,000–25,000 additional miles, divide the projected 12-month value drop by 12, and enter that monthly figure alongside your per-day wear-and-tear reserve."
    }
  ],
  testCases: [
    {
      name: "80% Balanced plan with loan and depreciation",
      inputs: {
        dailyRate: 75,
        bookedDays: 18,
        monthlyExtras: 120,
        protectionPlan: "80",
        monthlyLoanPayment: 480,
        monthlyInsurance: 180,
        maintenancePerDay: 9,
        depreciationMonthly: 220,
        vehicleEquityOrCash: 6000,
        annualDamageReserve: false
      },
      expected: { kpiId: "netProfit", approx: 134, tolerance: 0.5 }
    },
    {
      name: "90% More Earnings plan paid-off car with damage reserve",
      inputs: {
        dailyRate: 90,
        bookedDays: 20,
        monthlyExtras: 150,
        protectionPlan: "90",
        monthlyLoanPayment: 0,
        monthlyInsurance: 160,
        maintenancePerDay: 10,
        depreciationMonthly: 250,
        vehicleEquityOrCash: 18000,
        annualDamageReserve: true
      },
      expected: { kpiId: "netProfit", approx: 1087.71, tolerance: 0.5 }
    },
    {
      name: "75% Legacy plan comparison",
      inputs: {
        dailyRate: 75,
        bookedDays: 18,
        monthlyExtras: 120,
        protectionPlan: "75",
        monthlyLoanPayment: 480,
        monthlyInsurance: 180,
        maintenancePerDay: 9,
        depreciationMonthly: 220,
        vehicleEquityOrCash: 6000,
        annualDamageReserve: false
      },
      expected: { kpiId: "netProfit", approx: 60.5, tolerance: 0.5 }
    }
  ]
};

export function compute(values) {
  const dailyRate = Math.max(0, Number(values.dailyRate) || 0);
  const bookedDays = Math.min(31, Math.max(0, Number(values.bookedDays) || 0));
  const monthlyExtras = Math.max(0, Number(values.monthlyExtras) || 0);
  const monthlyLoanPayment = Math.max(0, Number(values.monthlyLoanPayment) || 0);
  const monthlyInsurance = Math.max(0, Number(values.monthlyInsurance) || 0);
  const maintenancePerDay = Math.max(0, Number(values.maintenancePerDay) || 0);
  const depreciationMonthly = Math.max(0, Number(values.depreciationMonthly) || 0);
  const vehicleEquityOrCash = Math.max(0, Number(values.vehicleEquityOrCash) || 0);
  const includeDamageReserve = Boolean(values.annualDamageReserve);

  const planKey = String(values.protectionPlan || "80");
  const planMap = {
    "90": { share: 0.90, cap: 2750 },
    "85": { share: 0.85, cap: 1625 },
    "80": { share: 0.80, cap: 1500 },
    "75": { share: 0.75, cap: 250 },
    "70": { share: 0.70, cap: 250 },
    "60": { share: 0.60, cap: 0 }
  };
  const selectedPlan = planMap[planKey] || planMap["80"];

  const grossRevenue = dailyRate * bookedDays + monthlyExtras;
  const hostPayout = grossRevenue * selectedPlan.share;
  const turoFee = grossRevenue - hostPayout;
  const maintenanceCost = maintenancePerDay * bookedDays;
  const damageReserve = includeDamageReserve ? (selectedPlan.cap * 0.25) / 12 : 0;

  const totalCosts =
    monthlyLoanPayment +
    monthlyInsurance +
    maintenanceCost +
    depreciationMonthly +
    damageReserve;

  const netProfit = hostPayout - totalCosts;
  const netMargin = grossRevenue > 0 ? (netProfit / grossRevenue) * 100 : 0;
  const annualRoi = vehicleEquityOrCash > 0 ? ((netProfit * 12) / vehicleEquityOrCash) * 100 : 0;
  const denom = grossRevenue > 0 ? grossRevenue : 1;

  const tone = netMargin >= 20 ? "good" : netProfit > 0 ? "warn" : "bad";
  const verdictTitle =
    netMargin >= 20
      ? "Strong car-sharing margin"
      : netProfit > 0
      ? "Positive cash margin, watch utilization"
      : "Operating at a monthly loss";
  const verdictDetail =
    "Turo pays out $" +
    hostPayout.toFixed(2) +
    "/mo (" +
    Math.round(selectedPlan.share * 100) +
    "% share, $" +
    selectedPlan.cap.toLocaleString("en-US") +
    " damage responsibility), yielding " +
    netMargin.toFixed(1) +
    "% net margin and " +
    annualRoi.toFixed(1) +
    "% annualized ROI.";

  return {
    kpis: [
      { id: "netProfit", label: "Monthly Net Profit", value: netProfit, format: "currency", highlight: true },
      { id: "hostPayout", label: "Turo Host Payout", value: hostPayout, format: "currency" },
      { id: "netMargin", label: "Net Margin", value: netMargin, format: "percent" },
      { id: "annualRoi", label: "Annualized Cash ROI", value: annualRoi, format: "percent" },
      { id: "damageCap", label: "Damage Responsibility", value: selectedPlan.cap, format: "currency" }
    ],
    breakdown: [
      { label: "Net Profit", amount: Math.max(0, netProfit), share: Math.max(0, (netProfit / denom) * 100), colorKey: "net" },
      { label: "Turo Plan Fee", amount: turoFee, share: (turoFee / denom) * 100, colorKey: "fee" },
      {
        label: "Loan & Insurance",
        amount: monthlyLoanPayment + monthlyInsurance,
        share: ((monthlyLoanPayment + monthlyInsurance) / denom) * 100,
        colorKey: "cost"
      },
      {
        label: "Maintenance & Reserve",
        amount: maintenanceCost + damageReserve,
        share: ((maintenanceCost + damageReserve) / denom) * 100,
        colorKey: "processing"
      },
      {
        label: "Depreciation",
        amount: depreciationMonthly,
        share: (depreciationMonthly / denom) * 100,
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
