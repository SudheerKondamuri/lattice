export type AuthorityTier = "Authoritative" | "Reference" | "Archived";

export interface KnowledgeSourceItem {
  id: string;
  label: string;
  sourceType: "Website crawl" | "PDF with OCR" | "Q&A spreadsheet";
  location: string;
  version: string;
  authority: AuthorityTier;
  schedule: string;
  chunks: number;
  warning?: string;
  rawPreview: string[];
  extractedSection: string;
  extractedHeading: string;
  extractedPassage: string;
  metadataPairs: Array<{ key: string; value: string }>;
}

export interface CitationItem {
  id: string;
  marker: string;
  sourceTitle: string;
  version: string;
  authority: AuthorityTier;
  sectionRef: string;
  excerpt: string;
  updatedAt: string;
  snippetHighlight: string;
}

export type CorrectionStageId = "outdated" | "repair" | "checked";

export interface CorrectionStage {
  id: CorrectionStageId;
  step: string;
  label: string;
  summary: string;
  answerState: "incorrect" | "draft" | "verified";
  answerText: string;
  sourceVersion: string;
  sourceHeading: string;
  sourceExcerpt: string;
  checkNote: string;
}

export type HumanVerdict = "Candidate better" | "Baseline better" | "Tie";

export interface EvaluationCase {
  id: string;
  question: string;
  baselineSummary: string;
  candidateSummary: string;
  preliminaryGrade: "Passed" | "Review needed";
  sourceDelta: string;
}

export interface ReleaseState {
  liveRelease: "04" | "05";
  candidateVersion: "05";
  lastActionNote: string;
}

export interface WorkflowStage {
  index: string;
  name: string;
  detail: string;
  linksTo: string;
}

export interface WidgetReply {
  grounded: boolean;
  answer: string;
  citation?: string;
  handoffEmail?: string;
}

export interface PlanSpec {
  name: string;
  price: string;
  cadence: string;
  summary: string;
  ctaLabel: string;
  ctaHref: string;
  emphasized?: boolean;
  allowances: Array<{ label: string; value: string }>;
}

export interface FaqEntry {
  id: string;
  question: string;
  answer: string;
}

export const KNOWLEDGE_SOURCES: KnowledgeSourceItem[] = [
  {
    id: "website",
    label: "Plans & exports",
    sourceType: "Website crawl",
    location: "https://docs.acme.example/plans-and-exports",
    version: "v04",
    authority: "Authoritative",
    schedule: "Daily website check",
    chunks: 14,
    rawPreview: [
      "GET /plans-and-exports (200 OK · text/html)",
      "<article data-doc-version='2026-04'>",
      "  <h2>Conversation & audit exports</h2>",
      "  <p>Starter and Growth workspaces can export full",
      "     conversation transcripts in CSV or JSON...</p>",
      "</article>",
    ],
    extractedSection: "Section 2.1 · Exports",
    extractedHeading: "Conversation & audit exports",
    extractedPassage:
      "Starter and Growth workspaces can export full conversation transcripts in CSV or JSON from Settings → Exports. Exports are restricted to workspace owners.",
    metadataPairs: [
      { key: "Source", value: "Website crawl" },
      { key: "Version", value: "v04 (active)" },
      { key: "Authority", value: "Authoritative" },
      { key: "Refresh", value: "Daily check" },
    ],
  },
  {
    id: "pdf",
    label: "Workspace migration guide",
    sourceType: "PDF with OCR",
    location: "workspace-migration-guide.pdf",
    version: "v03",
    authority: "Reference",
    schedule: "Uploaded snapshot",
    chunks: 22,
    warning: "Page 11 diagram skipped OCR (low contrast). Marked for operator review.",
    rawPreview: [
      "PDF 14 pages · 13 text + 1 scanned appendix",
      "Page 04 · Origin allowlist & iframe sandbox",
      "Page 08 · Email handoff routing",
      "Page 11 · [OCR warning: low-contrast scan]",
    ],
    extractedSection: "Page 04 · Embed origin rules",
    extractedHeading: "Allowed website origins",
    extractedPassage:
      "Each published widget validates the parent origin against the workspace allowlist before issuing an opaque visitor session token.",
    metadataPairs: [
      { key: "Source", value: "PDF (bounded OCR)" },
      { key: "Version", value: "v03 (active)" },
      { key: "Authority", value: "Reference" },
      { key: "Extraction", value: "13/14 pages clean" },
    ],
  },
  {
    id: "qa",
    label: "Support policy Q&A",
    sourceType: "Q&A spreadsheet",
    location: "support-policy-qa.xlsx",
    version: "v02",
    authority: "Authoritative",
    schedule: "Reviewed import",
    chunks: 38,
    rawPreview: [
      "Sheet: Billing & Handoff (38 rows)",
      "Row 14 | Q: Do we replace Zendesk or Intercom?",
      "Row 15 | Q: How are custom contract terms handled?",
      "Row 16 | Q: What happens when a source is deleted?",
    ],
    extractedSection: "Row 15 · Escalation policy",
    extractedHeading: "Undocumented & custom requests",
    extractedPassage:
      "If no approved passage covers a customer's question, the widget must not guess. It offers an email handoff to support@acme.example with the thread summary.",
    metadataPairs: [
      { key: "Source", value: "XLSX Q&A import" },
      { key: "Version", value: "v02 (active)" },
      { key: "Authority", value: "Authoritative" },
      { key: "Entries", value: "38 canonical rows" },
    ],
  },
];

export const INSPECTION_CITATIONS: CitationItem[] = [
  {
    id: "c1",
    marker: "[1]",
    sourceTitle: "Plans & exports",
    version: "v04",
    authority: "Authoritative",
    sectionRef: "Section 2.1 · Exports",
    updatedAt: "Synced today",
    snippetHighlight:
      "Starter and Growth workspaces can export full conversation transcripts in CSV or JSON from Settings → Exports.",
    excerpt:
      "Starter and Growth workspaces can export full conversation transcripts in CSV or JSON from Settings → Exports. Scheduled webhooks are not included.",
  },
  {
    id: "c2",
    marker: "[2]",
    sourceTitle: "Workspace permissions",
    version: "v03",
    authority: "Authoritative",
    sectionRef: "Section 1.4 · Roles",
    updatedAt: "Verified 3 days ago",
    snippetHighlight:
      "Transcript exports and origin allowlist changes are restricted to workspace owners.",
    excerpt:
      "Operators can inspect conversations and draft corrections. Transcript exports and origin allowlist changes are restricted to workspace owners.",
  },
];

export const CORRECTION_STAGES: CorrectionStage[] = [
  {
    id: "outdated",
    step: "01",
    label: "Outdated answer",
    summary: "A visitor asks about exports and receives a stale rule from an older docs revision.",
    answerState: "incorrect",
    answerText:
      "Conversation exports in CSV or JSON are only available on the Growth plan. Upgrade in Billing to enable downloads.",
    sourceVersion: "Plans & exports · v03 (stale)",
    sourceHeading: "Section 2.1 · Exports",
    sourceExcerpt:
      "CSV and JSON transcript downloads require an active Growth subscription.",
    checkNote: "Flagged in Conversations via “Improve this answer”.",
  },
  {
    id: "repair",
    step: "02",
    label: "Repair source & snippet",
    summary: "An operator edits the authoritative snippet and saves a versioned candidate without overwriting live traffic.",
    answerState: "draft",
    answerText:
      "Starter and Growth workspaces can both export conversations as CSV or JSON from Settings → Exports. Only workspace owners can run exports.",
    sourceVersion: "Plans & exports · v04 (candidate)",
    sourceHeading: "Section 2.1 · Exports",
    sourceExcerpt:
      "Starter and Growth workspaces can export full conversation transcripts in CSV or JSON from Settings → Exports. Exports are restricted to workspace owners.",
    checkNote: "Draft linked to original conversation turn #418.",
  },
  {
    id: "checked",
    step: "03",
    label: "Check & publish",
    summary: "Linked evaluation cases rerun against the candidate snapshot before atomic publication to Release 05.",
    answerState: "verified",
    answerText:
      "Yes — Starter and Growth workspaces can both export conversations as CSV or JSON from Settings → Exports [1]. Running an export requires workspace owner permissions [2].",
    sourceVersion: "Release 05 · Plans & exports v04",
    sourceHeading: "Linked check · 3/3 affected cases verified",
    sourceExcerpt:
      "Starter and Growth workspaces can export full conversation transcripts in CSV or JSON from Settings → Exports. Exports are restricted to workspace owners.",
    checkNote: "Published atomically. Release 04 remains available for instant rollback.",
  },
];

export const EVALUATION_CASES: EvaluationCase[] = [
  {
    id: "case-export",
    question: "Can I export conversations on the Starter plan?",
    baselineSummary: "States exports require Growth (cites stale v03).",
    candidateSummary: "Confirms CSV/JSON exports on Starter & Growth, owner-only (cites v04).",
    preliminaryGrade: "Passed",
    sourceDelta: "v03 → v04",
  },
  {
    id: "case-deleted",
    question: "What is our legacy 2024 enterprise SLA?",
    baselineSummary: "Quotes retired 2024 PDF excerpt.",
    candidateSummary: "Declines to guess after source deletion and offers email handoff.",
    preliminaryGrade: "Passed",
    sourceDelta: "Archived source excluded",
  },
  {
    id: "case-origin",
    question: "Can two domains share one embedded widget?",
    baselineSummary: "Mentions script tag without origin allowlist requirement.",
    candidateSummary: "Explains allowlisted parent origins required per workspace.",
    preliminaryGrade: "Review needed",
    sourceDelta: "v03 · Page 04",
  },
];

export const WORKFLOW_STAGES: WorkflowStage[] = [
  {
    index: "01",
    name: "Import",
    detail: "Crawl docs and sitemaps, or upload PDFs, Markdown, text, and Q&A sheets.",
    linksTo: "Normalized into versioned passages",
  },
  {
    index: "02",
    name: "Inspect",
    detail: "Review extracted sections, authority tiers, and OCR warnings before indexing.",
    linksTo: "Grounds live retrieval",
  },
  {
    index: "03",
    name: "Answer",
    detail: "Respond in your website widget with inspectable citations or hand off by email.",
    linksTo: "Logged with full evidence",
  },
  {
    index: "04",
    name: "Correct",
    detail: "Open any flawed reply, fix the underlying source or approved snippet once.",
    linksTo: "Captured as a regression case",
  },
  {
    index: "05",
    name: "Check",
    detail: "Compare candidate answers side-by-side with your baseline and record human verdicts.",
    linksTo: "Gates the release candidate",
  },
  {
    index: "06",
    name: "Publish",
    detail: "Promote a verified snapshot atomically and roll back to any prior release cleanly.",
    linksTo: "Loops back on daily source checks",
  },
];

export const WIDGET_EMBED_SNIPPET = `<script
  src="https://YOUR_FRONTEND/lattice-widget.js"
  data-agent="BACKEND_AGENT_UUID"
  defer
></script>`;

export const PRICING_PLANS: PlanSpec[] = [
  {
    name: "Starter",
    price: "$39",
    cadence: "/ month",
    summary: "For lean product teams replacing uninspected support bots with grounded answers.",
    ctaLabel: "Start with Starter",
    ctaHref: "/auth/sign-up",
    allowances: [
      { label: "Completed customer AI replies", value: "1,000 / mo" },
      { label: "Quality-check & comparison cases", value: "200 / mo" },
      { label: "Indexed source pages", value: "250 pages" },
      { label: "OCR & visual document pages", value: "100 / mo" },
      { label: "Workspace members", value: "Up to 2" },
      { label: "Customer-facing agent", value: "1 included" },
      { label: "Daily website checking & rollback", value: "Included" },
      { label: "Widget branding removal", value: "Included" },
    ],
  },
  {
    name: "Growth",
    price: "$99",
    cadence: "/ month",
    summary: "For growing support teams maintaining larger documentation sets and regular checks.",
    ctaLabel: "Start with Growth",
    ctaHref: "/auth/sign-up",
    emphasized: true,
    allowances: [
      { label: "Completed customer AI replies", value: "4,000 / mo" },
      { label: "Quality-check & comparison cases", value: "500 / mo" },
      { label: "Indexed source pages", value: "1,000 pages" },
      { label: "OCR & visual document pages", value: "250 / mo" },
      { label: "Workspace members", value: "Up to 5" },
      { label: "Customer-facing agent", value: "1 included" },
      { label: "Daily website checking & rollback", value: "Included" },
      { label: "Widget branding removal", value: "Included" },
    ],
  },
];

export const FAQ_ENTRIES: FaqEntry[] = [
  {
    id: "diff",
    question: "How does Lattice differ from an ordinary website chatbot?",
    answer:
      "Most chatbots stop after initial upload. Lattice connects every customer reply back to versioned source passages, lets you fix a wrong answer through a structured correction workflow, compares candidate changes against your baseline before launch, and publishes snapshots with instant rollback.",
  },
  {
    id: "sources",
    question: "Which knowledge sources are supported?",
    answer:
      "You can crawl websites and sitemaps with daily update checks, upload PDFs with bounded OCR and explicit partial-extraction warnings, or import Markdown, plain text, and CSV/XLSX Q&A sheets. Each source keeps version history and an authority tier.",
  },
  {
    id: "corrections",
    question: "How are incorrect answers corrected so they do not repeat?",
    answer:
      "From any conversation turn, choose Improve this answer to inspect the retrieved passages, edit or add an authoritative snippet, and save a regression case. The fix is tested in a candidate check before you publish a new release.",
  },
  {
    id: "checking",
    question: "Does Lattice claim automated checks guarantee perfect accuracy?",
    answer:
      "No. Preliminary model grading helps triage candidate changes, but human verdicts stay separate in side-by-side comparison. Publishing remains an explicit operator decision.",
  },
  {
    id: "helpdesk",
    question: "Do I need to replace my existing helpdesk?",
    answer:
      "No. Lattice runs as a sandboxed iframe widget on your website. When a question is undocumented or needs human follow-up, the widget hands off the visitor's contact details and thread summary to your existing support email inbox.",
  },
  {
    id: "deletions",
    question: "What happens when a source is deleted, and how is data isolated?",
    answer:
      "Each workspace is tenant-isolated with allowlisted widget origins and opaque visitor session tokens. Deleted sources are removed from retrieval eligibility immediately and cannot reappear even if you roll back to an older release.",
  },
];

export function resolveWidgetPreviewReply(rawQuestion: string): WidgetReply {
  const q = rawQuestion.trim().toLowerCase();

  if (!q) {
    return {
      grounded: true,
      answer:
        "Ask about conversation exports, workspace roles, embed origins, or try an undocumented question like custom contract terms.",
    };
  }

  if (q.includes("export") || q.includes("csv") || q.includes("json") || q.includes("starter")) {
    return {
      grounded: true,
      answer:
        "Both Starter and Growth workspaces can export full conversation transcripts in CSV or JSON from Settings → Exports. Exports are restricted to workspace owners.",
      citation: "Plans & exports · v04",
    };
  }

  if (q.includes("role") || q.includes("permission") || q.includes("owner") || q.includes("member")) {
    return {
      grounded: true,
      answer:
        "Operators can review transcripts and prepare corrections. Exporting data and editing allowed widget origins are restricted to workspace owners.",
      citation: "Workspace permissions · v03",
    };
  }

  if (q.includes("origin") || q.includes("domain") || q.includes("embed") || q.includes("widget")) {
    return {
      grounded: true,
      answer:
        "Add the deferred script tag to your site and allowlist each parent origin in Workspace Settings. The widget runs inside a sandboxed iframe with an opaque visitor token.",
      citation: "Workspace migration guide · v03",
    };
  }

  return {
    grounded: false,
    answer:
      "I didn't find an approved source covering that question. I can send this thread summary directly to the support team instead.",
    handoffEmail: "support@acme.example",
  };
}

export function applyReleaseAction(
  current: ReleaseState,
  target: "04" | "05",
): ReleaseState {
  if (target === "04") {
    return {
      ...current,
      liveRelease: "04",
      lastActionNote:
        "Pointer rolled back to Release 04 instantaneously. Deleted sources remain ineligible.",
    };
  }
  return {
    ...current,
    liveRelease: "05",
    lastActionNote:
      "Release 05 published atomically with Plans & exports v04 and 3 checked regression cases.",
  };
}

export function formatVerdictStatus(
  verdicts: Record<string, HumanVerdict>,
  caseId: string,
): string {
  const chosen = verdicts[caseId];
  return chosen ? `Human verdict recorded: ${chosen}.` : "No human verdict recorded yet.";
}
