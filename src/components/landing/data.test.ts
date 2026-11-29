import test from "node:test";
import assert from "node:assert/strict";
import {
  applyReleaseAction,
  formatVerdictStatus,
  resolveWidgetPreviewReply,
  PRICING_PLANS,
  WORKFLOW_STAGES,
} from "./data";

test("resolveWidgetPreviewReply grounds export questions in Plans & exports v04", () => {
  const reply = resolveWidgetPreviewReply("Can I export CSV on the Starter plan?");
  assert.equal(reply.grounded, true);
  assert.equal(reply.citation, "Plans & exports · v04");
  assert.match(reply.answer, /Starter and Growth/i);
});

test("resolveWidgetPreviewReply hands off undocumented questions by email without guessing", () => {
  const reply = resolveWidgetPreviewReply("Can you change my custom contract terms?");
  assert.equal(reply.grounded, false);
  assert.equal(reply.handoffEmail, "support@acme.example");
  assert.match(reply.answer, /didn't find an approved source/i);
});

test("applyReleaseAction switches cleanly between Release 05 and instant rollback to Release 04", () => {
  const initial = {
    liveRelease: "04" as const,
    candidateVersion: "05" as const,
    lastActionNote: "Ready",
  };
  const published = applyReleaseAction(initial, "05");
  assert.equal(published.liveRelease, "05");
  assert.match(published.lastActionNote, /Release 05 published atomically/i);

  const rolledBack = applyReleaseAction(published, "04");
  assert.equal(rolledBack.liveRelease, "04");
  assert.match(rolledBack.lastActionNote, /Deleted sources remain ineligible/i);
});

test("formatVerdictStatus keeps human verdicts explicit", () => {
  assert.equal(formatVerdictStatus({}, "case-export"), "No human verdict recorded yet.");
  assert.equal(
    formatVerdictStatus({ "case-export": "Candidate better" }, "case-export"),
    "Human verdict recorded: Candidate better.",
  );
});

test("verified product constants match Lattice 6-stage lifecycle and 2 documented plans", () => {
  assert.deepEqual(
    WORKFLOW_STAGES.map((stage) => stage.name),
    ["Import", "Inspect", "Answer", "Correct", "Check", "Publish"],
  );
  assert.deepEqual(
    PRICING_PLANS.map((plan) => `${plan.name}:${plan.price}`),
    ["Starter:$39", "Growth:$99"],
  );
});
