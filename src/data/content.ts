// All editable site copy lives here. Edit this file to update content —
// components just render it.

export const personal = {
  name: "Shah Wasif Fabian",
  location: "Charleston, Illinois",
  email: "swfabian@eiu.edu",
  linkedin: {
    label: "LinkedIn",
    url: "https://www.linkedin.com/in/shahwfabian/",
  },
  github: {
    label: "GitHub",
    url: "https://github.com/shahwfabian",
  },
  researchgate: {
    label: "ResearchGate",
    url: "https://www.researchgate.net/publication/406407559_Statistical_Evaluation_of_Momentum_Mean_Reversion_and_Regime_Dynamics_in_US_Equity_Markets_Working_Paper",
  },
  resumeUrl: "/resume.pdf",
};

export const nav = [
  { label: "Work", href: "#work" },
  { label: "Notes", href: "#notes" },
  { label: "Experience", href: "#experience" },
  { label: "Leadership", href: "#leadership" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

export const hero = {
  eyebrow: "Charleston, Illinois",
  headline: "I build systems for ideas that need to be tested.",
  subtext:
    "Business Analytics & Information Systems student at Eastern Illinois University. Most of what I build exists to answer one question: does this idea hold up, or does it just look like it does.",
  ctas: [
    { label: "View Work", href: "#work", primary: true },
    { label: "Read Notes", href: "#notes", primary: false },
    { label: "Contact", href: "#contact", primary: false },
  ],
};

export const about = {
  heading: "About",
  paragraphs: [
    "I like problems that don't resolve on the first pass. Markets are good at punishing an explanation that only sounds right — they'll wait until money is on the line to tell you it was lazy.",
    "Software is where an idea stops being able to hide. A strategy can sound reasonable in a sentence and fall apart the moment it has to run against real data. That gap is usually the interesting part.",
    "Writing is the same test in a different medium. I don't fully know what I think about something until I've tried to explain it clearly enough that someone else could disagree with it.",
    "I grew up in Bangladesh before moving to the United States — mostly relevant in that I've had practice building with whatever was actually available, not what I wished I had. Outside of that, I play guitar, badly enough to keep it interesting.",
  ],
  facts: [
    { label: "Program", value: "Business Analytics & Information Systems, Eastern Illinois University" },
    { label: "GPA", value: "4.00 / 4.00" },
    { label: "Minors", value: "Finance, Music Technology" },
  ],
};

export type Project = {
  slug: string;
  name: string;
  type: string;
  stack: string[];
  question: string;
  problem: string;
  survived: string;
  changed: string;
  links?: { label: string; href: string }[];
  visual?: "alphaforge" | "regime" | "audri" | "nal";
};

export const projects: Project[] = [
  {
    slug: "alphaforge",
    name: "AlphaForge",
    type: "Quantitative Backtesting Engine",
    stack: ["Python", "Pandas", "NumPy", "Streamlit", "SQLite"],
    question:
      "If a strategy looks good on a five-year backtest, how much of that is the strategy, and how much is the backtest being generous with you?",
    problem:
      "Most backtests are generous by default — no transaction costs, no regime change, no walk-forward discipline. A clean equity curve doesn't tell you whether a strategy would survive contact with a live market.",
    survived:
      "A six-strategy, event-driven engine tested across 2,514 trading days of SPY data, 500-path Monte Carlo simulation, and 5-fold walk-forward validation over 388 instruments. Under realistic transaction costs, momentum held up about 2.5× better than mean-reversion — its Sharpe fell 9.6% versus 24.0%.",
    changed:
      "I stopped trusting a backtest until I'd tried to make it lie to me first.",
    links: [{ label: "GitHub", href: "https://github.com/shahwfabian/AlphaForge" }],
    visual: "alphaforge",
  },
  {
    slug: "equity-regime-research",
    name: "Statistical Evaluation of Momentum, Mean Reversion, and Regime Dynamics",
    type: "Independent Quantitative Research",
    stack: ["Python", "Pandas", "Statsmodels", "NumPy"],
    question:
      "Does a momentum edge actually persist across market regimes, or does it just look that way in the window you happened to test?",
    problem:
      "Most factor studies pick one sample period and report one Sharpe ratio, which quietly assumes the market stays in the same mood the whole time. That assumption is usually wrong and rarely stated.",
    survived:
      "A regime-conditioned framework across 60+ years of U.S. equity data — 15,813 daily observations — using realized volatility, Newey-West inference, and an embargoed walk-forward split. It cut maximum drawdown from 63.3% to 14.1% while improving out-of-sample Sharpe from 0.545 to 0.777.",
    changed:
      "A strategy that only works in one regime isn't wrong. It's just incomplete until you say so.",
    links: [
      { label: "GitHub", href: "https://github.com/shahwfabian/equity-regime-research" },
      {
        label: "ResearchGate",
        href: "https://www.researchgate.net/publication/406407559_Statistical_Evaluation_of_Momentum_Mean_Reversion_and_Regime_Dynamics_in_US_Equity_Markets_Working_Paper",
      },
    ],
    visual: "regime",
  },
  {
    slug: "audri",
    name: "Audri",
    type: "Multi-Agent Scholarship Writing Platform",
    stack: ["Next.js", "React", "TypeScript", "Anthropic API", "Zustand", "Stripe"],
    question:
      "Could a scholarship essay stay genuinely personal — grounded in a real student's actual life, nothing invented — while taking under a minute instead of several hours to produce?",
    problem:
      "Most students don't lose scholarships for lack of merit. They lose them for lack of time and craft, especially on the small local awards that are the least competitive but take just as long to research and write for.",
    survived:
      "A 14,000-line Next.js and TypeScript application with a four-stage, multi-agent AI workflow — funder research, prompt analysis, drafting, and refinement — built on a show-don't-tell methodology adapted from published admissions-essay craft. Student profile data is encrypted at rest with AES-256-GCM, and every session is authenticated with a signed, server-verified token.",
    changed:
      "The hard part was never getting the AI to write well. It was making sure it couldn't invent a moment that didn't happen, just because that would've made the essay better.",
    links: [{ label: "GitHub", href: "https://github.com/shahwfabian/audri" }],
    visual: "audri",
  },
  {
    slug: "nal-internal-tools",
    name: "Internal Technology Tools",
    type: "Enterprise Systems Work",
    stack: ["Internal Tooling", "Networking", "Systems Migration"],
    question:
      "Could IT operations get faster for the people actually doing the work, not just look good in a report?",
    problem:
      "Workstation migrations and manual device tracking are unglamorous, high-stakes-if-wrong problems. They don't reward cleverness — they reward not breaking anything.",
    survived:
      "Zero data loss across 72 workstation migrations. An internal tracking tool for 95 printers and network devices that cut lookup time from 15–20 minutes to under 2.",
    changed:
      "The bar for this kind of work isn't impressive — it's invisible. The best sign it's working is that nobody has to think about it.",
    visual: "nal",
  },
];

export type Note = {
  title: string;
  blurb: string;
};

export const notes = {
  heading: "Notes",
  intro:
    "I write to figure out what I actually understand. Some ideas look better in my head than they do on paper. That is usually a sign the paper is doing its job.",
  note: "The list below is what's queued. Each one goes up once I've actually tested the idea, not before.",
  items: [
    {
      title: "Why Backtests Lie",
      blurb: "A backtest doesn't lie on purpose. It just agrees with whatever assumptions you forgot you made.",
    },
    {
      title: "The Danger of Pretty Charts",
      blurb: "The cleaner the equity curve, the more I want to know what got left out of it.",
    },
    {
      title: "What Transaction Costs Teach You",
      blurb: "Costs don't just eat returns — they tell you which strategies were never that robust to begin with.",
    },
    {
      title: "Markets Do Not Care About Your First Draft",
      blurb: "The market's favorite way to teach you something is to first let you be wrong with total confidence.",
    },
  ] satisfies Note[],
};

export type ExperienceEntry = {
  org: string;
  role: string;
  period: string;
  bullets: string[];
};

export const education = {
  org: "Eastern Illinois University",
  program: "Business Analytics & Information Systems",
  gpa: "4.00 / 4.00",
  minors: ["Finance", "Music Technology"],
};

export const experience: ExperienceEntry[] = [
  {
    org: "North American Lighting",
    role: "Information Technology Intern, Business Systems",
    period: "May 2026 – Present",
    bullets: [
      "Migrating 72 workstations across departments with zero data loss and no interruption to business-critical systems",
      "Built an internal tracking application for 95 printers and network devices, cutting lookup time from 15–20 minutes to under 2",
    ],
  },
  {
    org: "NK Cars & Bikes",
    role: "Co-Founder & Business Development Manager",
    period: "May 2023 – May 2026",
    bullets: [
      "Identified undervalued inventory and refined listing prices across a used-vehicle resale business",
      "Generated $35,000+ in sales across 20 vehicle transactions",
    ],
  },
];

export const leadership = {
  org: "North Bengal Extracurricular Activity Association",
  role: "Founder / President",
  intro:
    "Long before any of this, I was building a room for people to argue in — recruiting a team, finding a budget, and making sure four hundred strangers from five countries had somewhere real to show up to.",
  bullets: [
    "Founded and led North Bengal's first international Model United Nations conference",
    "Led an 88-member organizing team that hosted 400 delegates from five countries on a $40,000 budget, with $6,500 in secured sponsorship",
  ],
  recognition: [
    "Kennedy-Lugar YES Scholar, U.S. Department of State Alumni",
    "Sony Music Group Global Scholar",
    "Elie Wiesel Foundation Prize in Ethics Contest 2026 — Honorable Mention",
    "Queen's Commonwealth Essay Competition 2023 — Silver Award",
    "Bangladesh National Mathematical Olympiad — Bronze Medal",
    "Dean's List, Eastern Illinois University",
  ],
};

export const certifications = {
  heading: "Certifications & Independent Study",
  items: [
    "WorldQuant University Applied Data Science Lab Certificate",
    "Bloomberg Market Concepts (BMC)",
    "Reinforcement Learning Lectures — David Silver (DeepMind)",
    "Microsoft Certified: Power BI Data Analyst",
    "CS231n: Deep Learning for Computer Vision (Stanford University)",
  ],
};

export const skills = {
  heading: "Skills",
  groups: [
    { label: "Programming", items: ["Python", "SQL", "C++"] },
    {
      label: "Libraries & Tools",
      items: ["Pandas", "SQLite", "SciPy", "NumPy", "Git", "Power BI", "Streamlit", "Excel"],
    },
    {
      label: "Concepts",
      items: [
        "Probability",
        "Statistical Inference",
        "Regression Analysis",
        "Portfolio Analytics",
        "Risk Analytics",
        "Backtesting",
      ],
    },
    {
      label: "Languages",
      items: [
        "English (Fluent)",
        "Bengali (Fluent)",
        "Hindi (Conversational)",
        "Urdu (Conversational)",
      ],
    },
  ],
};

export const contact = {
  heading: "Contact",
  blurb:
    "If you are working on problems where ideas need to survive contact with data, I would be glad to talk.",
};
