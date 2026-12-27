export const profile = {
  name: "Yash Sakariya",
  email: "sakariyayash04@gmail.com",
  mobile: "+91 70164 84630",
  github: "https://github.com/yashsakariya04",
  linkedin: "https://www.linkedin.com/in/yashsakariya04/",
  resume: "/Yash-Sakariya-Resume.pdf",
  title: "AI Solution Architect",
  role: "Forward Deployed Engineer",
  location: "Gujarat, India",
  company: "Pucho.ai",
};
export const origin =
  process.env.SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? "https://" + process.env.VERCEL_PROJECT_PRODUCTION_URL
    : "http://localhost:3000");
export const nav = [
  ["Overview", "/"],
  ["Work", "/work"],
  ["Experience", "/experience"],
  ["Skills", "/skills"],
  ["About", "/about"],
] as const;
export const metrics = [
  { amount: "6", text: "Platforms built in 2026", href: "/experience" },
  {
    amount: "2,912+",
    text: "Tenders recovered",
    href: "/work/tenderos",
  },
  {
    amount: "~98%",
    text: "Sales workflow cost reduction",
    href: "/work/sales-os",
  },
];
