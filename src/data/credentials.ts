export type CredentialCategory = "Experience" | "Certifications" | "Education";

export type Credential = {
  title: string;
  issuer: string;
  date: string;
  category: CredentialCategory;
  description?: string;
  badgeImage?: string;
  certificateImage?: string;
  link?: string;
};

export const credentials: Credential[] = [
  {
    title: "Senior High School Teacher",
    issuer: "Philippine Christian University - Dasmariñas",
    date: "8 years",
    category: "Experience",
    description:
      "Taught across the ABM, HUMSS, STEM, and TVL strands, handling Entrepreneurship, Introduction to Organization and Management, Business Finance, Business Math, and Principles of Marketing. Class adviser since 2018 for various classes and strands, moderating daily student group chats and class pages and maintaining structured attendance/performance records, and also served as Chaplaincy Coordinator.",
  },
  {
    title: "Church Treasurer",
    issuer: "Tagaytay United Methodist Church",
    date: "2025–2026",
    category: "Experience",
    description:
      "Oversees church finances, including income/expense tracking, payroll, and special-project funds, while preparing reports for the multi-signature approval chain (Treasurer → Auditor/Finance Chair → Chairperson/Pastor). Automated this entire workflow by building GraceBooks, replacing manual paper-based bookkeeping with a digital system used by the finance team.",
  },
  {
    title: "Church Recording Secretary",
    issuer: "Tagaytay United Methodist Church",
    date: "2022–2025",
    category: "Experience",
    description:
      "Maintained official records of church board and committee meetings — minutes, attendance, and resolutions — ensuring accurate documentation to support governance and continuity across leadership transitions.",
  },
  {
    title: "Youth Camp Organizer & Finance Officer",
    issuer: "United Methodist Youth Fellowship",
    date: "2015–2022",
    category: "Experience",
    description:
      "Organized annual youth camps for large groups of participants starting in 2015, enforcing community guidelines and resolving recurring rule-compliance issues to keep the group experience safe and productive. Served as Finance Officer (2018–2022), tracking budgets and reporting to organization leadership.",
  },
  {
    title: "Credit Analyst",
    issuer: "BPI Family Bank",
    date: "2017–2018",
    category: "Experience",
    description:
      "Reviewed and verified high volumes of loan applicant documents against strict credit-policy criteria, producing accurate, well-documented recommendations with close attention to detail and minimal supervisory correction.",
  },
  {
    title: "Bachelor of Science in Business Management, Major in Financial Management",
    issuer: "Cavite State University - Don Severino Delas Alas Campus, Indang",
    date: "Graduated 2017",
    category: "Education",
  },
  {
    title: "Licensed Professional Teacher",
    issuer: "Professional Regulation Commission",
    date: "2022",
    category: "Certifications",
  },
  {
    title: "Lean Six Sigma White Belt",
    issuer: "MF Opex",
    date: "2025",
    category: "Certifications",
    badgeImage: "/credentials/white-belt-badge.png",
    certificateImage: "/credentials/white-belt-certificate.png",
    link: "https://certify.one/users/darrel-jake-austria/white-belt-certification-0fa82e",
  },
  {
    title: "Lean Six Sigma Yellow Belt",
    issuer: "MF Opex",
    date: "2025",
    category: "Certifications",
    badgeImage: "/credentials/yellow-belt-badge.png",
    certificateImage: "/credentials/yellow-belt-certificate.png",
    link: "https://certify.one/users/darrel-jake-austria/yellow-belt-certification-79cc3d",
  },
  {
    title: "Lean Six Sigma Green Belt",
    issuer: "MF Opex",
    date: "2025",
    category: "Certifications",
    badgeImage: "/credentials/green-belt-badge.png",
    certificateImage: "/credentials/green-belt-certificate.png",
    link: "https://certify.one/users/darrel-jake-austria/green-belt-certification-87eaf8",
  },
  {
    title: "Lean Six Sigma Black Belt",
    issuer: "MF Opex",
    date: "2025",
    category: "Certifications",
    badgeImage: "/credentials/black-belt-badge.png",
    certificateImage: "/credentials/black-belt-certificate.png",
    link: "https://certify.one/users/darrel-jake-austria/black-belt-certification-350d8b",
  },
  {
    title: "Lean Six Sigma AI Belt",
    issuer: "MF Opex",
    date: "2026",
    category: "Certifications",
    badgeImage: "/credentials/ai-belt-badge.png",
    certificateImage: "/credentials/ai-belt-certificate.png",
    link: "https://certify.one/users/darrel-jake-austria/lss-ai-belt",
  },
  {
    title: "Claude 101",
    issuer: "Anthropic Education",
    date: "June 2026",
    category: "Certifications",
    certificateImage: "/credentials/claude-101-certificate.jpg",
    link: "https://verify.skilljar.com/c/ryvqv4vxxi63",
  },
  {
    title: "AI Fluency: Framework & Foundations",
    issuer: "Anthropic Education",
    date: "June 2026",
    category: "Certifications",
    certificateImage: "/credentials/ai-fluency-framework-foundations-certificate.jpg",
    link: "https://verify.skilljar.com/c/2vveavtnczk8",
  },
  {
    title: "Introduction to Modern AI",
    issuer: "Cisco",
    date: "2026",
    category: "Certifications",
    certificateImage: "/credentials/cisco-intro-modern-ai-certificate.jpg",
    link: "https://www.credly.com/badges/7b9b86f8-713c-4123-b9d5-92cf3afe4fc4/public_url",
  },
  {
    title: "Amazon DSP Certification",
    issuer: "Amazon Ads Academy",
    date: "2026",
    category: "Certifications",
    certificateImage: "/credentials/amazon-dsp-certification-certificate.jpg",
    link: "https://advertising.amazon.com/academy/student/path/1532/amazon-dsp-certification",
  },
  {
    title: "Amazon DSP Advanced Certification",
    issuer: "Amazon Ads Academy",
    date: "2026",
    category: "Certifications",
    certificateImage: "/credentials/amazon-dsp-advanced-certification-certificate.jpg",
    link: "https://advertising.amazon.com/academy/student/path/6635/amazon-dsp-advanced-certification",
  },
  {
    title: "Amazon Sponsored Ads Certification",
    issuer: "Amazon Ads Academy",
    date: "2026",
    category: "Certifications",
    certificateImage: "/credentials/amazon-sponsored-ads-certification-certificate.jpg",
    link: "https://advertising.amazon.com/academy/student/path/1535/amazon-sponsored-ads-certification",
  },
  {
    title: "Amazon Sponsored Ads Advanced Certification",
    issuer: "Amazon Ads Academy",
    date: "2026",
    category: "Certifications",
    certificateImage: "/credentials/amazon-sponsored-ads-advanced-certification-certificate.jpg",
    link: "https://advertising.amazon.com/academy/student/path/61496/amazon-sponsored-ads-advanced-certification",
  },
];
