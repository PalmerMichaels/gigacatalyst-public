import assert from "node:assert/strict";
import test from "node:test";
import { featureFlags, users } from "../src/data/seed.js";
import { buildDemoState, recommendForUser } from "../src/recommendation.js";

test("buildDemoState creates one recommendation per user and feature flag", () => {
  const state = buildDemoState();
  assert.equal(state.recommendations.length, state.users.length * state.featureFlags.length);
});

test("new builders receive the guided workspace variant", () => {
  const user = users.find((candidate) => candidate.segment === "New Builder");
  const flag = featureFlags.find((candidate) => candidate.id === "workspace-shell");

  assert.ok(user);
  assert.ok(flag);

  const recommendation = recommendForUser(user, flag);
  assert.equal(recommendation.variantId, "guided-launchpad");
  assert.match(recommendation.reasons.join(" "), /activation|segment|goals/i);
});

test("power automators receive dense automation experiences", () => {
  const user = users.find((candidate) => candidate.segment === "Power Automator");
  const flag = featureFlags.find((candidate) => candidate.id === "assistant-density");

  assert.ok(user);
  assert.ok(flag);

  const recommendation = recommendForUser(user, flag);
  assert.equal(recommendation.variantId, "automation-console");
  assert.equal(recommendation.confidence, "High");
});

test("mock integration packets stay local", () => {
  const state = buildDemoState();
  assert.ok(state.integrations.length >= 3);
  assert.ok(state.integrations.every((packet) => packet.endpoint.startsWith("/mock/")));
});

test("runtime feedback can influence scores without external state", () => {
  const user = users.find((candidate) => candidate.id === "usr-omar-005");
  const flag = featureFlags.find((candidate) => candidate.id === "assistant-density");

  assert.ok(user);
  assert.ok(flag);

  const baseline = recommendForUser(user, flag);
  const state = buildDemoState([
    {
      id: "test-feedback",
      userId: user.id,
      variantId: baseline.variantId,
      rating: 5,
      sentiment: "positive",
      comment: "Synthetic test feedback.",
      createdAt: "2026-02-19T10:00:00.000Z"
    }
  ]);
  const updated = state.recommendations.find(
    (recommendation) => recommendation.userId === user.id && recommendation.flagId === flag.id
  );

  assert.ok(updated);
  assert.ok(updated.score >= baseline.score);
});
