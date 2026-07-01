export type SkillGroup = {
  category: string;
  skills: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    category: "Operations & Process",
    skills: [
      "Data Categorization & Reporting",
      "Process Documentation (SOPs)",
      "Lean Six Sigma Black Belt",
      "Attention to Detail & Accuracy",
    ],
  },
  {
    category: "AI & Advertising",
    skills: [
      "AI Fluency (Anthropic)",
      "Claude / Prompt Engineering",
      "Amazon Sponsored Ads",
      "Amazon DSP (Programmatic Advertising)",
    ],
  },
  {
    category: "Tools & Platforms",
    skills: [
      "Notion",
      "Google Workspace (Sheets, Docs, Drive)",
      "Microsoft Excel",
      "Firebase",
      "Trello / ClickUp / Slack",
    ],
  },
  {
    category: "Communication & Leadership",
    skills: [
      "Community & Group Moderation",
      "Conflict Resolution",
      "Written & Verbal Communication",
      "Growth & Engagement Tracking",
    ],
  },
];
