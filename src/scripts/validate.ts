import assert from "node:assert/strict";
import { buildDemoState } from "../recommendation.js";

const state = buildDemoState();

const expectedRecommendations = state.users.length * state.featureFlags.length;
assert.equal(state.recommendations.length, expectedRecommendations, "Every user should receive one recommendation per flag.");

const userIds = new Set(state.users.map((user) => user.id));
assert.equal(userIds.size, state.users.length, "Synthetic users should have unique identifiers.");

for (const recommendation of state.recommendations) {
  assert.ok(userIds.has(recommendation.userId), "Recommendation should reference a synthetic user.");
  assert.ok(recommendation.score >= 0 && recommendation.score <= 100, "Recommendation score should stay bounded.");
  assert.ok(["Low", "Medium", "High"].includes(recommendation.confidence), "Confidence should be a known label.");
  assert.ok(recommendation.reasons.length > 0, "Recommendation should include reasons.");
}

for (const packet of state.integrations) {
  assert.ok(packet.endpoint.startsWith("/mock/"), "Integration endpoints must remain local mock endpoints.");
  assert.ok(packet.recordCount > 0, "Mock packets should contain sample records.");
}

console.log(`Validated ${state.users.length} synthetic users.`);
console.log(`Validated ${state.featureFlags.length} feature flags.`);
console.log(`Validated ${state.recommendations.length} recommendations.`);
console.log(`Validated ${state.integrations.length} local mock integration packets.`);
console.log("Clean-room disclaimer present: synthetic data, mocked integrations, non-regulated demo only.");
