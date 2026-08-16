/**
 * DRK × METAPLANET — CENTRAL CONTENT MANIFEST
 * ============================================================================
 * Single source of truth for every factual claim in the experience.
 *
 * RULES
 *  1. No component may hardcode a business fact. Import it from here.
 *  2. Nothing is invented: no clients, mandates, partnerships, integrations,
 *     approvals, revenue, volume or live deployments.
 *  3. METAPLANET IS A MAPPED DEPLOYMENT TARGET. No mandate, agreement or
 *     engagement is in place. Every reference to it is written as opportunity,
 *     never as relationship. Anything that reads as "we already work with them"
 *     is a bug.
 *  4. Claims sourced from the strategy brief rather than independently verified
 *     are listed in `unverified` below and carry hedged wording in the copy.
 */

/* ========================================================================== */
/* TYPES                                                                       */
/* ========================================================================== */

export type SectionId =
  | "intro"
  | "gap"
  | "mismatch"
  | "pipeline"
  | "engine"
  | "pricing"
  | "stack"
  | "missing"
  | "wedge"
  | "transaction"
  | "architecture"
  | "expansion"
  | "close";

export const sections: { id: SectionId; label: string; index: string; title: string }[] = [
  { id: "intro", label: "OPENING", index: "01", title: "Tokenisation solved issuance" },
  { id: "gap", label: "THE GAP", index: "02", title: "Issued well, then barely traded" },
  { id: "mismatch", label: "MISMATCH", index: "03", title: "Two designs that cannot reconcile" },
  { id: "pipeline", label: "THE SYSTEM", index: "04", title: "Six questions, one chain" },
  { id: "engine", label: "THE ENGINE", index: "05", title: "How an asset is made liquid" },
  { id: "pricing", label: "PRICING", index: "06", title: "Credit and collateral in one loop" },
  { id: "stack", label: "THE STACK", index: "07", title: "Metaplanet's issuance layers" },
  { id: "missing", label: "THE FINDING", index: "08", title: "Six, zero, one" },
  { id: "wedge", label: "THE WEDGE", index: "09", title: "Start at the cash leg" },
  { id: "transaction", label: "EXECUTION", index: "10", title: "A transaction through the system" },
  { id: "architecture", label: "ARCHITECTURE", index: "11", title: "Permissioned liquidity" },
  { id: "expansion", label: "EXPANSION", index: "12", title: "Built once, deployed repeatedly" },
  { id: "close", label: "CLOSE", index: "13", title: "The connecting layer" },
];

export const brand = {
  name: "DRK",
  deck: "DRK × Metaplanet",
  discipline: "RWA Liquidity Infrastructure",
  confidentiality: "Confidential discussion material",
} as const;

/**
 * The status line. Appears at the opening and again at the close, and governs
 * the wording of every Metaplanet reference in between.
 */
export const status = {
  short: "Metaplanet is a mapped deployment target.",
  full: "Metaplanet is a mapped deployment target. No mandate, agreement or engagement is in place. Nothing here constitutes an offer, a commitment, or a representation of an existing relationship.",
} as const;

/**
 * Claims taken from the internal strategy brief and NOT independently verified.
 * The copy hedges each of these; this register is why.
 */
export const unverified = [
  "Progmat's share of cumulative domestic security-token issuance",
  "JPYC's status as Japan's first licensed yen stablecoin",
  "Progmat's migration timetable to Avalanche",
] as const;

/* ========================================================================== */
/* 01 — OPENING                                                                */
/* ========================================================================== */

export const intro = {
  eyebrow: "RWA LIQUIDITY INFRASTRUCTURE",
  line1: "Tokenisation solved",
  line1b: "issuance.",
  line2: "It did not solve",
  line2b: "trading.",
  lede: "DRK builds the liquidity infrastructure between tokenised assets and institutional capital.",
  pillars: ["Programmatic Trading", "Liquidity Infrastructure", "Market Operations"],
} as const;

/* ========================================================================== */
/* 02 — THE GAP                                                                */
/* ========================================================================== */

export const gap = {
  eyebrow: "THE PROBLEM",
  headline: "Issuance is solved.",
  headlineSignal: "Secondary liquidity is not.",
  lede: "The infrastructure to create these assets now works. The infrastructure to trade them after issue does not.",
  works: {
    title: "What already works",
    items: [
      "Issuance platforms and token standards",
      "Custody and transfer-agent infrastructure",
      "Registry, whitelisting and eligibility control",
      "Primary settlement and regulated distribution",
      "Regulated stablecoins for the cash leg",
    ],
  },
  fails: {
    title: "What does not",
    items: [
      "Continuous, credible price discovery",
      "Executable size at an institutional ticket",
      "Any orderly exit before maturity",
      "Depth that survives a single large seller",
      "A reference price a buy-side risk team will accept",
    ],
  },
  /** The compounding chain. This is why the gap is expensive, not just untidy. */
  chain: [
    { k: "trade", label: "Does not trade", note: "No continuous two-way market forms." },
    { k: "price", label: "Prices worse at issue", note: "Buyers discount what they cannot exit." },
    { k: "size", label: "Caps issue size", note: "The book will not absorb the intended size." },
    { k: "programme", label: "Constrains the programme", note: "Every issue behind it inherits the ceiling." },
  ],
  conclusion: "The assets get issued well —",
  conclusionSignal: "and then barely trade.",
} as const;

/* ========================================================================== */
/* 03 — MISMATCH                                                               */
/* ========================================================================== */

export const mismatch = {
  eyebrow: "WHY IT PERSISTS",
  headline: "Regulated assets cannot use the liquidity infrastructure built for crypto.",
  lede: "Not a demand problem. Not a marketing problem. The two designs make opposite assumptions, and no amount of effort reconciles them.",
  permissionless: {
    title: "A public liquidity pool assumes",
    sub: "PERMISSIONLESS",
    items: [
      "Anyone may hold the asset",
      "Anyone may receive a transfer",
      "No eligibility check at the point of transfer",
      "Liquidity sits permanently and openly onchain",
    ],
  },
  regulated: {
    title: "A security token assumes the opposite",
    sub: "PERMISSIONED",
    items: [
      "Whitelisted holders only",
      "Enforced transfer restrictions",
      "Eligibility checked at the contract level",
      "Every transfer is a compliance event",
    ],
  },
  conclusion: "So the market structure that works everywhere else in crypto",
  conclusionSignal: "is unavailable here.",
} as const;

/* ========================================================================== */
/* 04 — THE SYSTEM                                                             */
/* ========================================================================== */

/**
 * The plain-language build. Each stage leads with the question a non-specialist
 * would ask, and only then names the technical function. The technical term is
 * the annotation, not the headline — that ordering is the whole point.
 */
export const pipeline = {
  eyebrow: "WHAT DRK IS",
  headline: "Six questions stand between an issued asset and a working market.",
  lede: "DRK answers all six. Not a fragment of the chain — the whole path from a modelled price to a settled, reported trade.",
  stages: [
    {
      k: "value",
      n: "01",
      plain: "What is this worth?",
      term: "Fair Value",
      note: "Modelled from yield, spread, maturity and collateral — not discovered from a market that does not yet exist.",
    },
    {
      k: "risk",
      n: "02",
      plain: "Who is allowed to trade it?",
      term: "Risk & Eligibility",
      note: "Holder eligibility, inventory and collateral exposure, checked before a quote is ever shown.",
    },
    {
      k: "liquidity",
      n: "03",
      plain: "Where should the liquidity come from?",
      term: "Liquidity",
      note: "The mechanism that actually fits this asset, this size and this counterparty.",
    },
    {
      k: "execution",
      n: "04",
      plain: "How does the trade get done?",
      term: "Execution",
      note: "A firm quote at a stated size, with a defined expiry.",
    },
    {
      k: "settlement",
      n: "05",
      plain: "How does it settle, compliantly?",
      term: "Settlement",
      note: "Delivery-versus-payment through the regulated entity, against a defined cash leg.",
    },
    {
      k: "reporting",
      n: "06",
      plain: "What happened, and what do we now carry?",
      term: "Reporting",
      note: "Execution quality, inventory, exposure and hedge, published back to the counterparty.",
    },
  ],
  conclusion: "That chain is",
  conclusionSignal: "the company.",
} as const;

/* ========================================================================== */
/* 05 — THE ENGINE (THE MOAT)                                                  */
/* ========================================================================== */

export const engine = {
  eyebrow: "THE MOAT",
  headline: "The product is not a pool, an RFQ or a desk.",
  headlineSignal: "It is the engine that decides how an asset should be made liquid.",
  lede: "Several firms offer each of these mechanisms. None offers the layer that chooses between them, per transaction.",
  /** The decision inputs, in the order the engine reads them. */
  inputs: [
    { k: "size", label: "Trade size", hint: "Can inventory absorb it?" },
    { k: "urgency", label: "Urgency", hint: "Immediate, or workable?" },
    { k: "eligibility", label: "Eligibility", hint: "Is the buyer permitted?" },
    { k: "inventory", label: "Inventory", hint: "What is already on the book?" },
    { k: "collateral", label: "Collateral", hint: "How volatile is the backing?" },
    { k: "capital", label: "Available capital", hint: "What can be committed?" },
  ],
  routes: [
    {
      k: "principal",
      n: "01",
      name: "DRK inventory",
      note: "Own the risk and quote directly.",
      when: "Size fits the book and the risk is priceable.",
      capital: "principal",
    },
    {
      k: "external",
      n: "02",
      name: "External liquidity",
      note: "Source the other side from existing holders.",
      when: "A natural counterparty is reachable.",
      capital: "light",
    },
    {
      k: "agency",
      n: "03",
      name: "Agency execution",
      note: "Arrange the transaction without warehousing the asset.",
      when: "Size exceeds what inventory should carry.",
      capital: "light",
    },
    {
      k: "rfq",
      n: "04",
      name: "RFQ",
      note: "A firm, size-specific quote with a defined expiry.",
      when: "The counterparty needs certainty before committing.",
      capital: "either",
    },
    {
      k: "jit",
      n: "05",
      name: "Just-in-time liquidity",
      note: "Expose liquidity only when a valid transaction arrives.",
      when: "Standing liquidity would be picked off.",
      capital: "principal",
    },
    {
      k: "permissioned",
      n: "06",
      name: "Permissioned onchain",
      note: "Proprietary pricing with eligibility-controlled settlement.",
      when: "Settlement must stay onchain and restricted.",
      capital: "principal",
    },
    {
      k: "issuer",
      n: "07",
      name: "Issuer / redemption",
      note: "Use primary-secondary dislocation where the issuer's terms allow.",
      when: "Redemption is cheaper than the secondary price.",
      capital: "light",
    },
  ],
  pivot: {
    label: "SAME ASSET. SAME COUNTERPARTY.",
    signal: "DIFFERENT LIQUIDITY PATH.",
  },
  /**
   * The capital point, kept as architecture rather than as a fundraise. The
   * routing layer is buildable before principal capital exists; capital adds
   * branches the engine is permitted to select, and changes nothing else.
   */
  capital: {
    title: "Infrastructure first. Balance sheet later.",
    body: "Routing, pricing and eligibility are buildable before principal capital is required. Capital widens the branches the engine may select — it does not change the architecture.",
    light: "Buildable without principal capital",
    principal: "Unlocked as the balance sheet grows",
  },
} as const;

/* ========================================================================== */
/* 06 — PRICING                                                                */
/* ========================================================================== */

export const pricing = {
  eyebrow: "PRICING",
  headline: "A Bitcoin-backed instrument is not a bond with a crypto label on it.",
  lede: "Where collateral coverage is written into the credit structure, the collateral asset's price feeds into coverage — and therefore into the instrument's risk, and its price. A desk that stops before the collateral leg is pricing half the instrument.",
  loop: [
    { k: "px", n: "01", label: "Collateral price moves", note: "24/7, volatile, never closed" },
    { k: "cov", n: "02", label: "Coverage ratio changes", note: "Mechanical, from the structure" },
    { k: "credit", n: "03", label: "Credit adjustment", note: "Risk repriced against coverage" },
    { k: "fv", n: "04", label: "Modelled fair value", note: "The reference the desk quotes from" },
    { k: "quote", n: "05", label: "Executable quote", note: "Firm, at a stated size" },
    { k: "hedge", n: "06", label: "Hedge requirement", note: "Sized from the same model" },
  ],
  /** Why the two obvious incumbents cannot do this. */
  incumbents: [
    {
      k: "bond",
      who: "A traditional credit desk",
      has: ["Credit", "Yield", "Maturity", "Spread"],
      lacks: "Not built for 24/7 collateral dynamics or EVM settlement rails.",
    },
    {
      k: "pool",
      who: "A public liquidity pool",
      has: ["24/7 liquidity", "Onchain execution"],
      lacks: "Not built to price credit or enforce holder eligibility.",
    },
  ],
  drk: {
    who: "DRK",
    has: ["Credit", "Collateral", "Eligibility", "Liquidity", "Execution", "Settlement"],
    note: "One model, one loop, one quote.",
  },
  conclusion: "Carrying the collateral leg through to the quote is what makes the price",
  conclusionSignal: "tighter than either can offer.",
} as const;

/* ========================================================================== */
/* 07 — THE STACK                                                              */
/* ========================================================================== */

export const stack = {
  eyebrow: "DEPLOYMENT TARGET",
  headline: "Metaplanet has assembled an unusually complete issuance stack.",
  lede: "Very few organisations contain this much of the chain in one place. Which is what makes it interesting — and what makes the gap at the bottom of it conspicuous.",
  layers: [
    {
      k: "inc",
      name: "Metaplanet Inc.",
      role: "The collateral",
      note: "Tokyo-listed, holds a large Bitcoin treasury.",
    },
    {
      k: "nova",
      name: "Project NOVA",
      role: "The instrument",
      note: "Its programme for Bitcoin-backed digital credit — corporate bonds and structured credit using BTC as collateral or credit enhancement.",
    },
    {
      k: "securities",
      name: "Metaplanet Securities",
      role: "The regulated principal",
      note: "A Type I Financial Instruments Business licence — acquired rather than applied for.",
    },
    {
      k: "progmat",
      name: "Progmat",
      role: "Issuance rails",
      note: "A leading Japanese security-token platform with a bank consortium behind it, reported to be migrating to Avalanche — which would mean EVM.",
    },
    {
      k: "jpyc",
      name: "JPYC",
      role: "The cash leg",
      note: "A licensed yen stablecoin, live on Avalanche, Ethereum and Polygon.",
    },
    {
      k: "ventures",
      name: "Metaplanet Ventures",
      role: "Issuer pipeline",
      note: "A fund investing in Japanese Bitcoin infrastructure — stablecoins, lending, payments, derivatives.",
    },
  ],
  missing: {
    name: "Secondary-market liquidity",
    role: "The gap",
    note: "The layer that turns an issued asset into one an institution can buy at a reference price and later sell.",
    drk: "Where DRK would sit",
  },
  demand: {
    name: "Institutional capital",
    role: "The demand",
    note: "Buy-side that requires a reference price and a credible exit before it will hold size.",
  },
} as const;

/* ========================================================================== */
/* 08 — THE FINDING                                                            */
/* ========================================================================== */

export const missing = {
  eyebrow: "THE FINDING",
  headline: "Every layer in that stack is an issuance layer.",
  figures: [
    {
      k: "six",
      fig: "6",
      cap: "Layers assembled",
      note: "Treasury, instrument, licence, issuance rails, cash leg, issuer pipeline.",
      tone: "ink",
    },
    {
      k: "zero",
      fig: "0",
      cap: "Secondary-market layers",
      note: "Nothing in the stack makes an asset trade once it has been issued.",
      tone: "warn",
    },
    {
      k: "one",
      fig: "1",
      cap: "Missing floor",
      note: "The layer that converts an issued asset into a functioning market.",
      tone: "signal",
    },
  ],
  cost: {
    title: "What the gap costs",
    body: "The value of the six is capped by the one that is absent. An asset that does not trade prices worse at issue, which caps issue size, which constrains every issue behind it. The constraint is not on the next instrument — it is on the programme.",
  },
  offer: {
    title: "The opportunity DRK is describing",
    body: "Not another layer bolted on top. The floor underneath the part that has already been built — so the licence, the platform, the stablecoin and the treasury resolve into something an institution can buy at a reference price and later sell.",
  },
  conclusion: "On that reading Metaplanet is a",
  conclusionSignal: "compelling first deployment",
  conclusionTail: "— not the definition of DRK.",
} as const;

/* ========================================================================== */
/* 09 — THE WEDGE                                                              */
/* ========================================================================== */

export const wedge = {
  eyebrow: "PROPOSED FIRST STEP",
  headline: "Start at the cash leg.",
  headlineSignal: "JPYC.",
  lede: "Every tokenised-asset trade has a cash leg. If the cash leg is inefficient, nothing above it clears efficiently — and unlike the rest of the stack, this one is live today.",
  pairs: ["JPYC ↔ USDC", "JPYC ↔ USDT", "JPYC ↔ BTC / ETH"],
  chains: ["Avalanche", "Ethereum", "Polygon"],
  drkRuns: {
    title: "What DRK would run",
    items: ["Pricing", "Inventory", "Execution", "Rebalancing", "Hedging", "Reporting"],
  },
  entityKeeps: {
    title: "What the licensed entity keeps",
    items: [
      "Regulated issuance",
      "Redemption",
      "Settlement responsibility",
      "Distribution and the client relationship",
    ],
  },
  why: [
    {
      k: "independent",
      title: "Independent of the credit programme",
      note: "It does not wait on Project NOVA's timetable, or on any instrument being issued first.",
    },
    {
      k: "regulatory",
      title: "No regulatory question to resolve first",
      note: "The settlement asset is already licensed and already circulating.",
    },
    {
      k: "scale",
      title: "Deployable at DRK's current scale",
      note: "No institutional balance sheet is required to be useful here.",
    },
  ],
  conclusion: "A concrete first engagement",
  conclusionSignal: "before the larger opportunity is ready.",
} as const;

/* ========================================================================== */
/* 10 — EXECUTION                                                              */
/* ========================================================================== */

export const transaction = {
  eyebrow: "WORKED EXAMPLE",
  headline: "An institution wants to sell tokenised credit before maturity.",
  lede: "Illustrative, to show the chain resolving on a single ticket. Watch which route the engine selects — and why it is not the obvious one.",
  ticket: {
    size: "¥50M",
    asset: "Tokenised credit",
    side: "SELL",
    timing: "Before maturity",
  },
  steps: [
    {
      k: "fv",
      n: "01",
      stage: "Fair value",
      action: "Models yield, spread, maturity, collateral coverage and BTC.",
      out: "Reference price established",
    },
    {
      k: "risk",
      n: "02",
      stage: "Risk",
      action: "Checks counterparty eligibility, current inventory and collateral exposure.",
      out: "Cleared to quote",
    },
    {
      k: "liq",
      n: "03",
      stage: "Liquidity",
      action: "Determines ¥50M exceeds what current inventory should absorb.",
      out: "Principal route declined",
    },
    {
      k: "route",
      n: "04",
      stage: "Route",
      action: "Selects agency execution plus external holders.",
      out: "Route 03 + Route 02",
    },
    {
      k: "exec",
      n: "05",
      stage: "Execute",
      action: "Firm quote, size-specific, defined expiry.",
      out: "Counterparty can act on it",
    },
    {
      k: "settle",
      n: "06",
      stage: "Settle",
      action: "Delivery-versus-payment through the regulated entity.",
      out: "Compliance intact",
    },
    {
      k: "rebal",
      n: "07",
      stage: "Rebalance",
      action: "Updates hedge, inventory and reporting.",
      out: "Loop closes",
    },
  ],
  conclusion: "The engine declined its own balance sheet and still filled the ticket.",
  conclusionSignal: "That is the point of having a router.",
} as const;

/* ========================================================================== */
/* 11 — ARCHITECTURE                                                           */
/* ========================================================================== */

export const architecture = {
  eyebrow: "ARCHITECTURE",
  headline: "Liquidity that becomes executable when an eligible transaction arrives.",
  lede: "The liquidity does not need to sit permanently in a public pool. A regulated instrument requires eligibility to be checked at the point of transfer anyway — so the compliance constraint and the proprietary-liquidity design point in the same direction.",
  terms: [
    { k: "pricing", label: "Offchain proprietary pricing", note: "The model stays private" },
    { k: "checks", label: "Eligibility and risk checks", note: "Enforced before transfer" },
    { k: "settle", label: "Onchain settlement", note: "Delivery-versus-payment, restricted" },
    { k: "inventory", label: "Controlled inventory", note: "Exposed only against a valid trade" },
  ],
  result: "Permissioned RWA liquidity",
  constraints: {
    title: "What DRK does not do",
    sub: "STATED DELIBERATELY",
    items: [
      {
        k: "amm",
        title: "No public AMM for regulated security tokens",
        note: "DRK would not propose one, and would advise against it.",
      },
      {
        k: "issuance",
        title: "No issuance, redemption or distribution",
        note: "These stay with the licensed entity, along with their economics.",
      },
      {
        k: "defend",
        title: "No obligation to defend a price",
        note: "Liquidity provision is not price support and is never presented as such.",
      },
      {
        k: "capital",
        title: "No discretionary use of client capital",
        note: "Only assigned, ring-fenced balances, under per-programme limits.",
      },
    ],
  },
} as const;

/* ========================================================================== */
/* 12 — EXPANSION                                                              */
/* ========================================================================== */

export const expansion = {
  eyebrow: "EXPANSION",
  headline: "Built once. Deployed repeatedly.",
  lede: "Once the infrastructure works for the first asset, the marginal cost of the second is integration rather than invention.",
  hops: [
    { k: "first", n: "01", name: "First deployment", note: "One asset, one market structure, proven end to end." },
    { k: "ventures", n: "02", name: "Metaplanet Ventures", note: "Portfolio companies issuing their own instruments." },
    { k: "future", n: "03", name: "Future Metaplanet assets", note: "Successive issues and structured products." },
    { k: "progmat", n: "04", name: "Additional Progmat issuers", note: "The consortium's wider issuance base." },
    { k: "other", n: "05", name: "Other RWA platforms", note: "Same engine, different rails and jurisdictions." },
  ],
  assets: [
    "Tokenised credit",
    "Bonds",
    "Structured products",
    "Regulated stablecoins",
    "Bitcoin-backed instruments",
    "Future tokenised assets",
  ],
  commercial: {
    title: "How DRK is paid",
    note: "Exact structure is negotiated per deployment. Issuance, redemption and distribution economics stay with the licensed entity.",
    lines: [
      { k: "retainer", name: "Infrastructure retainer", kind: "Recurring", note: "Operating the pricing, routing, risk and reporting stack." },
      { k: "execution", name: "Execution and routing", kind: "Per transaction", note: "Including agency flow, where DRK takes no risk." },
      { k: "liquidity", name: "Liquidity economics", kind: "Principal", note: "Spread and inventory, where DRK commits capital." },
      { k: "risk", name: "Risk and monitoring", kind: "Recurring", note: "Fair-value publication and coverage monitoring." },
      { k: "mandate", name: "Per-asset mandates", kind: "Per deployment", note: "Defined size, limits and service levels." },
      { k: "ecosystem", name: "Ecosystem economics", kind: "Compounding", note: "Terms that scale across additional issuers." },
    ],
  },
  conclusion: "The infrastructure becomes more valuable",
  conclusionSignal: "with every asset that uses it.",
} as const;

/* ========================================================================== */
/* 13 — CLOSE                                                                  */
/* ========================================================================== */

export const close = {
  eyebrow: "NEXT",
  /**
   * Four authored lines, not three sentences. Each is rendered in its own
   * masked wipe, and a mask clips anything past a single line — so the breaks
   * are set here rather than left to the browser.
   */
  line1: "Tokenisation creates the assets.",
  line2: "Institutions create the demand.",
  line3: "DRK builds the liquidity layer",
  line4: "that connects them.",
  startingPoints: {
    title: "Potential starting points",
    sub: "IN ORDER OF READINESS — PROPOSED, NOT AGREED",
    items: [
      { k: "jpyc", name: "JPYC settlement liquidity", note: "Startable independently of everything else." },
      { k: "fv", name: "Fair value and monitoring", note: "Published reference pricing for a credit instrument." },
      { k: "design", name: "Secondary-market design", note: "Market structure for tokenised credit." },
      { k: "progmat", name: "Progmat / EVM integration", note: "Scoping the rails and the settlement path." },
      { k: "launch", name: "Portfolio launch support", note: "Across Metaplanet Ventures companies." },
    ],
  },
  contacts: [
    { k: "nick", name: "Nick Desai", lines: [
      { label: "Telegram", value: "@luffy0x888" },
      { label: "Email", value: "ace@ftnow.us" },
    ] },
    { k: "mark", name: "Mark Byerley", lines: [
      { label: "Telegram", value: "@unicornnnn" },
    ] },
  ],
} as const;
