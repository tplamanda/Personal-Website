/*
  EDIT THIS FILE TO CHANGE WHAT APPEARS ON YOUR SITE.
  Everything is plain text inside quotes. Keep the commas and quote marks.
  Leave a value as "" to hide it (for example a project with no demo link).
*/
window.SITE = {
  /* ---------- Basics ---------- */
  name: "Amanda Tan",
  headline: "Learning, trying, building things",
  intro:
    "Humanities graduate turned finance operations professional. Now learning to vibe code, crochet and speak a new language (or two).",
  location: {
    current: "Tokyo, Japan",
    origin: "Singapore, Singapore",
    aimingFor: ["Stockholm or Gothenburg, Sweden", "Copenhagen, Denmark"],
  },

  /* ---------- About Me ----------
     Leave languages or visa as [] to hide that line. */
  hobbies: [
    "Crochet",
    "Rock climbing",
    "Reading",
    "Field hockey",
    { name: "Collecting", items: ["CDs", "Stationery: stickers, washi tapes and notebooks"] },
  ],
  languages: [], // e.g. ["English", "Swedish (beginner)"]
  visa: ["No sponsorship required for Sweden and Denmark", "Visa conversion required for Tokyo, Japan"],

  /* ---------- Fun facts ----------
     Each one is hidden under a climbing hold sticker. */
  revealPrompt: "Peel to reveal",
  funFacts: [
    "Did a women's doubles HYROX for fun in 2024.",
    "Leash trained my cat.",
    "Accidentally represented my faculty in a tennis singles competition in university. That was how I found out how long a tennis game could be.",
  ],
  email: "nicetomeetyoumandy@gmail.com", // used by the email icon and in error messages
  github: "https://github.com/tplamanda",
  linkedin: "https://www.linkedin.com/in/amandatanpl",

  /* ---------- Request resume form ----------
     1. Go to https://web3forms.com and enter your email to get a free access key.
     2. Paste the key below. Requests will be emailed to the address you used. */
  formKey: "8a24064c-5cfa-4996-b6f0-a31d2f67a65c",

  /* ---------- Page wording ----------
     Headings, buttons, labels and form messages. */
  ui: {
    titleSuffix: "Portfolio",
    nav: {
      about: "About Me",
      projects: "Projects",
      resume: "Resume",
      request: "Request",
      "fun-facts": "Fun facts",
    },
    back: "Back to the sticker sheet",
    requestButton: "Request my resume",
    codeLink: "Code",
    about: {
      current: "Currently",
      origin: "Origin",
      aimingFor: "Open to roles in",
      visa: "Visa",
      languages: "Languages",
      hobbies: "Hobbies",
    },
    form: {
      name: "Name",
      email: "Email",
      company: "Company (optional)",
      submit: "Request resume",
      sending: "Sending…",
      subject: "Resume request from your portfolio",
      missingName: "Enter your name.",
      invalidEmail: "Enter a valid email address.",
      notSetUp: "The request form is not set up yet.",
      sent: "Thanks. Your request has been sent.",
      failed: "Your request did not send. Email {email} directly.", // {email} is replaced with your address
    },
  },

  /* ---------- Projects ----------
     Each project is a book sticker that peels off when tapped,
     then opens as a pop-up book.
     A description starting with "(WIP)" gets a blue cover.
     Add a project by copying one block (from { to },) and pasting it below.
     description: a short line shown at the top of the open book, or "".
     details: headed paragraphs, or [] for none.
     demo / code: web addresses for the links, or "" to hide them.
     image: optional. Put a screenshot in the images folder, e.g. "images/tracker.png".
     Projects appear in the order listed. */
  closeBookPrompt: "Close the book",
  projects: [
    {
      title: "Grocery Price Tracker",
      description: "",
      details: [
        {
          label: "Problem",
          text: "In Singapore, I saved the prices of household products from different shops and brands in my Notes app so I could compare them.",
        },
        { label: "What I did", text: "I built a price tracker for my life in Japan." },
        { label: "Goal", text: "Get the best price for the products I use often." },
        { label: "Next improvement", text: "A photo feature to scan price tags." },
      ],
      tags: ["Web app", "Japan"],
      demo: "demo/index.html",
      demoLabel: "Try the demo",
      code: "",
      image: "",
    },
    {
      title: "Telegram Receipt Bot",
      description: "",
      details: [
        {
          label: "Problem",
          text: "My statements in Japan list Japanese vendor names, so at the end of the month I often wasn't sure what each charge was for. Matching receipts to amounts took a lot of time, and my partner and I had no shared payment card for shared items.",
        },
        { label: "Goal", text: "Spend less time sorting out amounts and receipts." },
        {
          label: "How it works",
          text: "Send a receipt to the Telegram bot, then pick a category and who paid.",
        },
        {
          label: "Month end",
          text: "Import everything into our main Google Sheet, match it against my statement and consolidate the payments my partner made.",
        },
      ],
      tags: ["Telegram bot", "Google Sheets"],
      demo: "https://claude.ai/artifact/LzRSHeipGfgNZ8pQZg7df2",
      demoLabel: "Try the demo",
      code: "",
      image: "",
    },
    {
      title: "Guesthouse",
      description: "(WIP) For friends and family who wish to stay with us in Japan",
      details: [],
      tags: [],
      demo: "",
      code: "",
      image: "",
    },
    {
      title: "PharmaFun",
      description: "(WIP) A game to recommend Japanese pharmacy products to friends visiting",
      details: [],
      tags: [],
      demo: "",
      code: "",
      image: "",
    },
  ],

  /* ---------- Resume section ---------- */
  resume: {
    heading: "Resume",
    summary:
      "Finance operations professional with about 5 years in accounts receivable and collections, mostly in SaaS. I enjoy automating reporting and improving finance processes, with strengths that run from policy design to software rollout.",
    nextStep:
      "Next, I want to broaden into billing and analysis, and build more AI-\u2060native experience in process improvement and automation.",

    experienceHeading: "Experience",
    experience: [
      {
        role: "Senior Accounts Receivable Operations Analyst",
        company: "Zendesk",
        period: "2021-2025",
        notes: [
          "First AR hire. Documented and further developed collections processes.",
          "Built out the policies that affected other departments.",
          "Co-led a software implementation and was the functional lead for the software.",
          "Managed 3 external vendors while managing projects involving internal collections, cash applications and the AR dispute team.",
          "Automated reporting with Google Apps Script.",
        ],
      },
      {
        role: "Finance Assistant",
        company: "Affordable Art Fair",
        period: "2019-2020",
        notes: ["AR, AP, reconciliation and month-end close across Singapore, Australia and Hong Kong."],
      },
    ],

    educationHeading: "Education",
    education: [
      { school: "Nanyang Technological\u00a0University", course: "B.A. (Hons) Psychology" },
      { school: "Singapore Polytechnic", course: "Specialist Diploma in Professional Accounting" },
    ],

    softwareHeading: "Software Experience",
    software: ["NetSuite", "Salesforce", "Zuora", "HighRadius", "Cforia", "Google Apps Script"],

    requestHeading: "Request my resume",
    requestText: "Leave your details and I will email you a copy.",
  },
};
