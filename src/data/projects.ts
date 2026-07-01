export type ProjectImage = {
  src: string;
  caption: string;
};

export type Project = {
  title: string;
  description: string;
  tags: string[];
  link?: string;
  repo?: string;
  image?: string;
  gallery?: ProjectImage[];
  securityHighlights?: string[];
  aiAssisted?: boolean;
};

export const profile = {
  name: "Darrel Jake T. Austria",
  tagline: "Systems Operations Builder",
  bio: "I'm Darrel — I like taking messy, manual processes and turning them into systems people can actually rely on. That starts with the unglamorous part: tracking activity daily, categorizing it consistently, and keeping records clean enough that someone else can trust and reuse them. Most of my work lives at the intersection of operations, data, and code — moderating communities, organizing datasets, and building tools that small teams can run without needing an IT department behind them.",
  email: "darreljakebusiness@gmail.com",
  github: "https://github.com/darreljake",
};

export const projects: Project[] = [
  {
    title: "GraceBooks — Church Finance & Membership Management System",
    description:
      "A role-based finance and membership management system built for Tagaytay United Methodist Church, replacing manual paper bookkeeping with a digital workflow for income/expense tracking, payroll, membership & attendance records, special-project funds, and a multi-signature report approval chain (Treasurer submits → Auditor/Finance Chair approve → Chairperson/Pastor sign off). Built as a no-build-step static site to keep it maintainable by a small team, then extended with PWA support and a Capacitor-based Android app shell so volunteers can install it like a native app for beta testing.",
    tags: [
      "Firebase (Auth, Firestore, Storage, Hosting)",
      "Vanilla JavaScript",
      "HTML/CSS",
      "PWA / Service Workers",
      "Capacitor",
      "Android",
      "Firestore Security Rules",
      "GitHub Actions CI/CD",
    ],
    link: "https://gracebooks-7eebc.web.app",
    repo: "https://github.com/darreljake/Gracebooks",
    image: "/projects/gracebooks/portfolio-cover.png",
    gallery: [
      {
        src: "/projects/gracebooks/mockup-login.png",
        caption:
          "Login screen — role-based authentication (Treasurer, Pastor, Auditor, Finance Chair, Money Counter, and more) backed by Firebase Auth, with the church's own branding and background photo.",
      },
      {
        src: "/projects/gracebooks/mockup-dashboard.png",
        caption:
          "Post-login dashboard — menu items generated dynamically per signed-in role, so a Treasurer sees the full financial toolset while other roles only see what's relevant to them.",
      },
      {
        src: "/projects/gracebooks/mockup-income.png",
        caption:
          "Tithe/collection entry workflow — instant name-or-code member lookup, a running draft list of the day's entries, and a live cash subtotal so the money counter can reconcile as collection happens.",
      },
      {
        src: "/projects/gracebooks/mockup-expense.png",
        caption:
          "Expense entry and ledger — category/subcategory tagging, payee and receipt capture with client- and server-side validation, and a running ledger with paid/pending status badges.",
      },
      {
        src: "/projects/gracebooks/mockup-reports.png",
        caption:
          "Reports dashboard — KPI cards, a 5-year year-over-year income/expense/net comparison chart, and a top-expense-categories breakdown, all rendered with hand-drawn SVG (no charting library).",
      },
      {
        src: "/projects/gracebooks/mockup-budget.png",
        caption:
          "Budget vs. Actual tracking — per-category progress bars with automatic amber (≥90%) and red (≥100%) alerts, plus a summary banner of categories near or over budget.",
      },
      {
        src: "/projects/gracebooks/mockup-report-workflow.png",
        caption:
          "Multi-signatory report approval workflow — a visual status stepper (Submitted → Auditor → Finance Chair → Signatures → Finalized) with return-reason banner and full routing history.",
      },
      {
        src: "/projects/gracebooks/mockup-print-report.png",
        caption:
          "Final printable financial report — church letterhead, income/expense summary, net position, and signature blocks for Treasurer, Auditor, Finance Chair, Pastor, and Chairperson.",
      },
    ],
    securityHighlights: [
      "Role-based access control (RBAC) enforced at the database level via Firestore Security Rules — 10 distinct roles (Treasurer, Pastor, Auditor, Finance Chair, etc.), each scoped to only the data and actions their responsibility requires, with a default-deny fallback for anything unspecified.",
      "No SQL injection surface — built on Cloud Firestore (NoSQL) with parameterized SDK queries; structurally immune to the SQL/query-injection class of attacks.",
      "XSS-hardened rendering — all user-supplied text is HTML-escaped before being inserted into the DOM, audited and fixed app-wide.",
      "Server-enforced file upload validation — receipts, proofs, and signatures are restricted by content-type and file size at the security-rules layer (not just client-side JS, which is trivially bypassable), with write access scoped to the Treasurer role or the uploading user only.",
      "Bot/scripted-abuse protection via Firebase App Check (reCAPTCHA v3) — validates that requests to the database and storage come from the genuine app, not scripts or replayed API calls.",
      "Full audit trail — every create/update/delete on financial records writes a before/after snapshot to an immutable audit log, readable only by Treasurer and Auditor roles.",
      "Multi-signatory approval workflow — financial reports require sequential sign-off (Treasurer → Auditor/Finance Chair → Pastor/Chairperson) before being finalized, mirroring real internal-controls practice instead of single-point editing.",
    ],
    aiAssisted: true,
  },
  {
    title: "Klaro — Teacher Operating System",
    description:
      "Built after fellow faculty kept flagging the same complaint: grading, attendance, and academic documentation were repetitive, manual, and error-prone. Klaro converts those workflows into structured, reusable digital processes — mapping each recurring task, removing the steps that caused inconsistent records, and giving teachers a single system for documentation instead of scattered spreadsheets and paper logs. The result is faster reporting and cleaner, more consistent data across sections and terms.",
    tags: [
      "Process Mapping",
      "Workflow Automation",
      "Data Organization & Reporting",
      "Web App",
    ],
    image: "/projects/klaro/mockup-dashboard.png",
    gallery: [
      {
        src: "/projects/klaro/mockup-dashboard.png",
        caption:
          "Daily workspace dashboard — student/section counts at a glance, plus an auto-generated open-tasks list (e.g. sections missing today's attendance) so nothing recurring falls through the cracks.",
      },
      {
        src: "/projects/klaro/mockup-students.png",
        caption:
          "Student master database — paste or upload a class list to instantly check intake completeness per section, with a live donut chart of complete/missing/no-intake records.",
      },
      {
        src: "/projects/klaro/mockup-attendance.png",
        caption:
          "Attendance — per-section daily logging with an offline buffer, so records still get captured when the connection drops and sync automatically once it's back.",
      },
      {
        src: "/projects/klaro/mockup-submissions.png",
        caption:
          "Submission tracking — activity-based monitoring for missing, late, and unchecked work, with optional one-click Google Classroom activity creation and import.",
      },
      {
        src: "/projects/klaro/mockup-grades.png",
        caption:
          "Grade monitoring — class record per section/subject/quarter with DepEd-aligned WW/PT/Exam weighting templates for every track (SSHS, K12, TechPro, Work Immersion, and more).",
      },
      {
        src: "/projects/klaro/mockup-reports.png",
        caption:
          "SF1/SF2 report readiness — every section checked for approved, pending, and missing-detail records before export, so the official DepEd forms come out clean the first time.",
      },
      {
        src: "/projects/klaro/mockup-generator.png",
        caption:
          "AI academic generator — a guided 7-step pipeline (topic intake → curriculum map → weekly learning plans → modules → tests) that turns a DepEd curriculum guide into teacher-ready output.",
      },
      {
        src: "/projects/klaro/mockup-settings.png",
        caption:
          "Workspace settings — school year, section, and subject configuration, plus Google Classroom connection and shareable intake links, all in one hub.",
      },
    ],
    aiAssisted: true,
  },
];
