# GraceBooks — Portfolio Picture Descriptions

All images are illustrative recreations with placeholder data — no real church financial or membership records are shown. Located in `resources/`.

## portfolio-cover.png
Branding cover/thumbnail for the project card — app icon, name, and tech tags (Firebase, PWA, Capacitor, Android) on a maroon gradient background.

## mockup-login.png
Login screen. Role-based authentication (Treasurer, Pastor, Auditor, Finance Chair, Money Counter, and more) backed by Firebase Auth, with the church's own branding and background photo.

## mockup-dashboard.png
Post-login dashboard. Menu items are generated dynamically per signed-in role — a Treasurer sees the full financial toolset, while other roles only see the pages relevant to their responsibilities.

## mockup-income.png
Tithe/collection entry workflow. Features an instant name-or-code member lookup (in-memory autocomplete, no per-keystroke database calls), a running draft list of the day's entries, and a live cash subtotal so the money counter can reconcile bills as collection happens — not just at the end.

## mockup-expense.png
Expense entry and ledger. Category/subcategory tagging, payee and receipt capture (PDF/image upload validated both client- and server-side), and a running ledger with paid/pending status badges.

## mockup-reports.png
Reports dashboard. KPI cards (income, expenses, net, YoY change) plus a 5-year year-over-year income/expense/net comparison chart and a top-expense-categories breakdown — all rendered with hand-drawn SVG, no charting library dependency.

## mockup-budget.png
Budget vs. Actual tracking. Per-category progress bars with automatic amber (≥90%) and red (≥100%) alerts, plus a summary banner listing every category that's near or over its budget at a glance.

## mockup-report-workflow.png
Multi-signatory report approval workflow. A visual status stepper (Submitted → Auditor → Finance Chair → Signatures → Finalized) with a return-reason banner and full routing history, modeling the church's real Treasurer → Auditor/Finance Chair → Pastor sign-off chain.

## mockup-print-report.png
Final printable financial report. Church letterhead, income/expense summary, net position, and signature blocks for Treasurer, Auditor, Finance Chair, Pastor, and Chairperson — the document produced at the end of the approval workflow above.
