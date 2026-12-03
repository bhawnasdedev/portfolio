import type { StaticImageData } from "next/image";
import masteryMadeShot from "@/assets/projects/masterymade.webp";
import drivmanShot from "@/assets/projects/drivman.webp";
import streetLinkShot from "@/assets/projects/streetlink.webp";
import drivmanMark from "@/assets/logos/drivman-mark.webp";
import streetLinkMark from "@/assets/logos/streetlink-mark.svg";

/** All site content lives here. Text is taken from Bhawna Singh's CV. */

export const site = {
  name: "Bhawna Singh",
  roleLines: ["SOFTWARE QA", "ENGINEER"] as const,
  heroLines: ["Software QA", "engineer."] as const,
  headline: "Software QA Engineer | Automation Testing",
  description:
    "QA Engineer with 6+ years of experience in manual and automation testing of production-level web and mobile applications.",
  email: "bhawnasdedev@gmail.com",
  phone: "+91-8949034677",
  address: "Noida, India",
  timeZone: "Asia/Kolkata",
  timeZoneLabel: "IST",
  availability: "Immediate Joiner",
  resumeFile: "Bhawna_Singh_Resume.pdf",
  bookingUrl: "mailto:bhawnasdedev@gmail.com?subject=15%20min%20call",
};

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "FAQ", href: "#faq" },
];

/** `logo` = image shown in a white tile; `monogram` is used when there is no logo file. */
export type Client = { name: string; person: string; logo?: StaticImageData; monogram?: string };

export const clientLogos: Client[] = [
  { name: "StreetLink", person: "UK Government Project", logo: streetLinkMark },
  { name: "Align360", person: "MasteryMade Ecosystem", monogram: "MM" },
  { name: "Drivman", person: "Online Auto Parts Store", logo: drivmanMark },
  { name: "Online Form India", person: "Government Filing", monogram: "OF" },
];

/** Headline pieces: `accent` = gradient, `strong` = dark, `muted` = gray. */
export type HeadlinePart = { text: string; tone: "accent" | "strong" | "muted" };

export const aboutHeadline: HeadlinePart[] = [
  { text: "QA Engineer", tone: "accent" },
  { text: " with 6+ years of experience in manual and automation testing", tone: "strong" },
  { text: " of production-level web and mobile applications.", tone: "muted" },
];

export const aboutIntro =
  "Skilled in Cypress, Selenium, Playwright, Appium and API testing, with experience building automation frameworks and CI/CD-integrated test suites. Currently testing AI/ML and LLM-based platforms as a freelancer, validating model outputs, prompt workflows and multi-agent systems.";

export const stats = {
  experience: {
    value: "6+",
    label: "Years of manual and automation testing of production-level web and mobile applications.",
  },
  award: { title: "~40% less manual testing effort", detail: "Automated regression suites · WsCube Tech" },
  availability: { value: "Immediate", label: "Joiner, ready to start right away" },
  highlight:
    "Currently testing AI/ML and LLM-based platforms as a freelancer, including a UK government-backed project (StreetLink).",
};

export const experience = [
  {
    role: "Freelancer (Self-Employed)",
    company: "QA & AI Testing — Client Projects",
    period: "Jan 2026 – Present",
    points: [
      "Testing AI/ML, LLM-based and web platforms for clients, including a UK government-backed project (StreetLink).",
      "Validating model outputs, prompt automation, multi-agent workflows and backend APIs for accuracy and reliability.",
    ],
  },
  {
    role: "QA Tester (Automation + Manual)",
    company: "WsCube Tech — Client Projects (Production Level)",
    period: "Jan 2023 – Dec 2025",
    points: [
      "Designed and automated regression test suites for production-grade web applications, reducing manual testing effort by ~40%.",
      "Built reusable automation frameworks using Cypress and Selenium, improving execution efficiency and maintainability.",
      "Performed end-to-end testing across web and mobile applications, ensuring cross-platform consistency.",
      "Integrated automated test execution with CI/CD pipelines (GitHub Actions), enabling faster and reliable releases.",
      "Conducted API automation and validation to ensure data consistency across services.",
      "Used Claude AI and AI tools to generate test cases, identify edge cases, and debug failing tests.",
    ],
  },
  {
    role: "QA Tester",
    company: "DigiCoders Technologies Pvt. Ltd.",
    period: "Aug 2019 – Dec 2022",
    points: [
      "Executed functional and regression testing for e-commerce and SaaS-based applications.",
      "Created and maintained 100+ structured test cases, improving defect detection before release.",
      "Performed API testing using Postman and validated backend data flow.",
      "Collaborated with developers to debug issues and reduce production defects by ~25%.",
      "Contributed to early-stage automation scripts and reusable testing components.",
    ],
  },
];

export const skills = [
  { group: "Automation", items: ["Cypress", "Selenium WebDriver", "Playwright"] },
  { group: "Mobile Testing", items: ["Appium (Android Testing)"] },
  { group: "API Testing", items: ["Postman", "REST API Automation", "FastAPI Service Testing"] },
  { group: "AI Testing", items: ["ML Model Output Validation", "LLM Output Testing", "Prompt & Agentic Workflow Testing"] },
  { group: "Languages", items: ["JavaScript", "Python"] },
  { group: "Frameworks", items: ["Mocha", "Jest"] },
  { group: "Database", items: ["MySQL", "MongoDB"] },
  { group: "Tools", items: ["Git", "GitHub", "JIRA", "VS Code"] },
  { group: "Concepts", items: ["Page Object Model", "Test Strategy Design"] },
  { group: "AI Tools", items: ["Claude AI", "ChatGPT", "AI-based Test Case Generation"] },
];

export const education = {
  degree: "Bachelor of Technology — Computer Science and Engineering (Distance)",
  school: "Sagar Institute of Technology and Management · Jun 2025",
};

export type Project = {
  title: string;
  titleAccent?: string;
  /** Small label above the title (role, context, dates). */
  client: string;
  description: string;
  points?: string[];
  tags: string[];
  theme: "blue" | "lavender" | "sunset" | "rose" | "ember";
  href?: string;
  image?: StaticImageData;
  /** Show the image as a centred logo on white instead of a full-bleed screenshot. */
  imageIsLogo?: boolean;
};

export const projects: Project[] = [
  {
    title: "Street",
    titleAccent: "Link",
    client: "UK Government Project · Freelance — Testing Role · Feb 2026 – Present",
    description: "Tested AI/ML features of a government-backed platform supporting rough sleepers across the UK.",
    points: [
      "Validated ML pipeline outputs and model behaviour on real-world datasets.",
      "Tested LLM-based processing of user-reported data for accuracy and consistency.",
      "Verified performance and reliability of deployed models.",
    ],
    tags: ["AI/ML Testing", "LLM Output Testing", "Model Validation"],
    theme: "sunset",
    href: "https://thestreetlink.org.uk",
    image: streetLinkShot,
  },
  {
    title: "Align360",
    titleAccent: "Influencer",
    client: "MasteryMade Ecosystem · Freelance — Testing Role",
    description:
      "Tested an AI-driven influencer platform for managing assistants and followers via agentic AI workflows.",
    points: [
      "Validated prompt automation and chat-based assistant interactions.",
      "Tested multi-agent coordination and task execution flows.",
      "Performed API testing of FastAPI backend services for real-time AI interactions.",
    ],
    tags: ["Agentic AI Testing", "Prompt Automation", "FastAPI API Testing"],
    theme: "blue",
    href: "https://masterymade.com",
    image: masteryMadeShot,
  },
  {
    title: "Drivman",
    client: "Online Auto Parts Store · Testing Role",
    description: "Tested an online e-commerce store selling motor auto parts.",
    points: [
      "Performed functional and regression testing of product browsing, cart, checkout and order flows.",
      "Reported and tracked defects through to resolution.",
    ],
    tags: ["Functional Testing", "Regression Testing", "Defect Tracking"],
    theme: "lavender",
    href: "https://drivman.com",
    image: drivmanShot,
  },
  {
    title: "Online Form",
    titleAccent: "India",
    client: "Government Application Filing Platform · Testing Role",
    description:
      "Tested a government application filing platform for Indian citizens (certificates, licences, ID documents, scheme registrations).",
    points: [
      "Validated guided forms, automatic form validation rules and document uploads.",
      "Tested online fee payment and application status tracking flows.",
      "Verified secure handling of personal data.",
    ],
    tags: ["Guided forms & validation", "Document uploads", "Fee payment flow", "Status tracking"],
    theme: "rose",
  },
  {
    title: "Ecommerce",
    titleAccent: "Automation Framework",
    client: "Tech · Cypress, JavaScript, CI/CD",
    description:
      "Developed a scalable automation framework covering authentication, cart, checkout, and order workflows.",
    points: [
      "Implemented Page Object Model (POM) for reusable and maintainable test structure.",
      "Integrated CI/CD pipelines to execute tests on every code push.",
      "Designed data-driven testing using fixtures and custom commands.",
      "Added reporting with screenshots, logs, and failure tracking for debugging.",
      "Leveraged AI tools (Claude, ChatGPT) to improve test scenarios and edge case coverage.",
    ],
    tags: ["Authentication", "Cart", "Checkout", "Order workflows"],
    theme: "ember",
  },
];

export const faqs = [
  {
    q: "What kind of testing do you do?",
    a: "Manual and automation testing of production-level web and mobile applications: functional, regression, end-to-end and API testing, plus testing of AI/ML and LLM-based platforms.",
  },
  {
    q: "Which tools and frameworks do you use?",
    a: "Cypress, Selenium WebDriver and Playwright for automation; Appium for Android testing; Postman and REST API automation for APIs; Mocha and Jest; JavaScript and Python; Git, GitHub, JIRA and VS Code.",
  },
  {
    q: "Do you test AI and LLM-based products?",
    a: "Yes. I validate ML model outputs, test LLM output quality, and test prompt and agentic workflows, including multi-agent systems and the backend APIs behind them.",
  },
  {
    q: "Can you set up an automation framework from scratch?",
    a: "Yes. I have built reusable automation frameworks with Cypress and Selenium using the Page Object Model, data-driven tests and CI/CD integration with GitHub Actions.",
  },
  {
    q: "How much experience do you have, and when can you start?",
    a: "6+ years: DigiCoders Technologies (2019–2022), WsCube Tech (2023–2025) and freelance QA & AI testing since January 2026. I'm an immediate joiner.",
  },
];

export const socials = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/bhawna-dev", icon: "linkedin" },
] as const;
