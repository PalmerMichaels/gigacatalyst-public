import { analyticsEvents, demoGeneratedAt, featureFlags, feedbackRecords, users } from "./data/seed.js";
import type {
  AnalyticsEvent,
  Confidence,
  DemoState,
  FeatureFlag,
  FeedbackRecord,
  MockIntegrationPacket,
  Recommendation,
  Segment,
  SegmentSummary,
  UiVariant,
  UserProfile
} from "./types.js";

interface VariantScore {
  variant: UiVariant;
  rawScore: number;
  reasons: string[];
}

const confidenceWeight: Record<Confidence, number> = {
  Low: 1,
  Medium: 2,
  High: 3
};

export function buildDemoState(extraFeedback: FeedbackRecord[] = []): DemoState {
  const feedback = [...feedbackRecords, ...extraFeedback];
  const recommendations = users.flatMap((user) =>
    featureFlags.map((flag) => recommendForUser(user, flag, analyticsEvents, feedback))
  );

  return {
    generatedAt: demoGeneratedAt,
    users,
    featureFlags,
    analyticsEvents,
    feedback,
    recommendations,
    segments: summarizeSegments(users, recommendations),
    integrations: buildMockIntegrationPackets(recommendations, feedback)
  };
}

export function recommendForUser(
  user: UserProfile,
  flag: FeatureFlag,
  events: AnalyticsEvent[] = analyticsEvents,
  feedback: FeedbackRecord[] = feedbackRecords
): Recommendation {
  if (flag.variants.length === 0) {
    throw new Error(`Feature flag ${flag.id} has no variants.`);
  }

  const scored = flag.variants
    .map((variant) => scoreVariant(user, flag, variant, events, feedback))
    .sort((left, right) => right.rawScore - left.rawScore || left.variant.label.localeCompare(right.variant.label));

  const winner = scored[0];
  if (!winner) {
    throw new Error(`Feature flag ${flag.id} could not be scored.`);
  }

  const runnerUp = scored[1];
  const score = clamp(Math.round(winner.rawScore), 0, 100);
  const gap = winner.rawScore - (runnerUp?.rawScore ?? 0);
  const confidence = confidenceFromGap(gap);

  return {
    userId: user.id,
    userName: user.displayName,
    segment: user.segment,
    flagId: flag.id,
    flagName: flag.name,
    variantId: winner.variant.id,
    variantLabel: winner.variant.label,
    accent: winner.variant.accent,
    score,
    confidence,
    reasons: winner.reasons.slice(0, 4),
    nextStep: composeNextStep(user, winner.variant, confidence)
  };
}

export function summarizeSegments(profiles: UserProfile[], recommendations: Recommendation[]): SegmentSummary[] {
  const segments = Array.from(new Set(profiles.map((profile) => profile.segment))).sort();

  return segments.map((segment) => {
    const segmentUsers = profiles.filter((profile) => profile.segment === segment);
    const userIds = new Set(segmentUsers.map((profile) => profile.id));
    const segmentRecommendations = recommendations.filter((recommendation) => userIds.has(recommendation.userId));
    const variantLabels = segmentRecommendations.map((recommendation) => recommendation.variantLabel);

    return {
      segment,
      userCount: segmentUsers.length,
      averageActivation: average(segmentUsers.map((profile) => profile.signals.activationScore)),
      averageChurnRisk: roundTo(average(segmentUsers.map((profile) => profile.signals.churnRisk)), 2),
      highConfidenceRecommendations: segmentRecommendations.filter((recommendation) => recommendation.confidence === "High").length,
      mostRecommendedVariant: mostFrequent(variantLabels)
    };
  });
}

export function buildMockIntegrationPackets(
  recommendations: Recommendation[],
  feedback: FeedbackRecord[] = feedbackRecords
): MockIntegrationPacket[] {
  const segmentPayload = summarizeSegments(users, recommendations).map((segment) => ({
    segment: segment.segment,
    users: segment.userCount,
    averageActivation: segment.averageActivation,
    averageChurnRisk: segment.averageChurnRisk,
    recommendedExperience: segment.mostRecommendedVariant
  }));

  return [
    {
      id: "mock-analytics-events",
      name: "Mock Analytics Event Export",
      endpoint: "/mock/analytics/events",
      description: "Local-only exposure events that a product analytics tool could receive.",
      recordCount: recommendations.length,
      payload: {
        source: "local-clean-room-demo",
        eventType: "personalization_variant_recommended",
        events: recommendations.slice(0, 8).map((recommendation) => ({
          userId: recommendation.userId,
          flagId: recommendation.flagId,
          variantId: recommendation.variantId,
          confidence: recommendation.confidence,
          score: recommendation.score
        }))
      }
    },
    {
      id: "mock-feature-flag-export",
      name: "Mock Feature Flag Export",
      endpoint: "/mock/feature-flags/export",
      description: "Local-only flag configuration preview for a fictional delivery layer.",
      recordCount: featureFlags.length,
      payload: {
        environment: "local-sandbox",
        flags: featureFlags.map((flag) => ({
          id: flag.id,
          defaultVariantId: flag.defaultVariantId,
          availableVariants: flag.variants.map((variant) => variant.id)
        }))
      }
    },
    {
      id: "mock-crm-segments",
      name: "Mock Segment Sync",
      endpoint: "/mock/crm/segments",
      description: "Local-only segment summary for a fictional customer data destination.",
      recordCount: segmentPayload.length,
      payload: {
        source: "local-clean-room-demo",
        feedbackRecords: feedback.length,
        segments: segmentPayload
      }
    }
  ];
}

function scoreVariant(
  user: UserProfile,
  flag: FeatureFlag,
  variant: UiVariant,
  events: AnalyticsEvent[],
  feedback: FeedbackRecord[]
): VariantScore {
  const reasons: string[] = [];
  let score = variant.id === flag.defaultVariantId ? 46 : 42;

  if (matchesTarget(variant, user.segment)) {
    score += 24;
    reasons.push(`Matches ${user.segment.toLowerCase()} segment.`);
  }

  const goalMatches = countGoalMatches(user.goals, variant);
  if (goalMatches > 0) {
    score += Math.min(goalMatches * 7, 18);
    reasons.push("Aligns with stated user goals.");
  }

  if (user.signals.activationScore < 50 && matchesTarget(variant, "activation")) {
    score += 14;
    reasons.push("Supports lower activation momentum.");
  }

  if (user.signals.churnRisk >= 0.45 && matchesTarget(variant, "retention")) {
    score += 11;
    reasons.push("Adds guardrails for retention risk.");
  }

  if (user.signals.collaborationScore >= 70 && matchesTarget(variant, "collaboration")) {
    score += 13;
    reasons.push("Prioritizes collaborative workflow signals.");
  }

  if (user.signals.automationReadiness >= 70 && matchesTarget(variant, "automation")) {
    score += 15;
    reasons.push("Fits advanced automation readiness.");
  }

  if (user.signals.sessionsLast30Days >= 20 && matchesTarget(variant, "advanced")) {
    score += 8;
    reasons.push("Matches high recent usage depth.");
  }

  if (user.signals.lastFeedback === "negative" && matchesTarget(variant, "low confidence")) {
    score += 8;
    reasons.push("Responds to recent negative feedback with a simpler path.");
  }

  const feedbackLift = feedbackLiftForVariant(variant.id, feedback);
  if (feedbackLift !== 0) {
    score += feedbackLift;
    reasons.push(feedbackLift > 0 ? "Similar feedback records rate this variant well." : "Similar feedback records suggest caution.");
  }

  const eventCount = events.filter((event) => event.userId === user.id && event.variantId === variant.id).length;
  if (eventCount > 0) {
    score += Math.min(eventCount * 5, 10);
    reasons.push("Recent synthetic events show engagement with this experience.");
  }

  if (reasons.length === 0) {
    reasons.push("Uses the default safe configuration while more feedback is collected.");
  }

  return { variant, rawScore: score, reasons };
}

function matchesTarget(variant: UiVariant, target: string): boolean {
  const normalizedTarget = normalize(target);
  return variant.recommendedFor.some((marker) => normalize(marker) === normalizedTarget);
}

function countGoalMatches(goals: string[], variant: UiVariant): number {
  const goalText = normalize(goals.join(" "));
  return variant.recommendedFor.filter((marker) => {
    const normalizedMarker = normalize(marker);
    if (goalText.includes(normalizedMarker)) {
      return true;
    }

    return normalizedMarker
      .split(" ")
      .filter((token) => token.length > 5)
      .some((token) => goalText.includes(token));
  }).length;
}

function feedbackLiftForVariant(variantId: string, feedback: FeedbackRecord[]): number {
  const matching = feedback.filter((record) => record.variantId === variantId);
  if (matching.length === 0) {
    return 0;
  }

  const meanRating = average(matching.map((record) => record.rating));
  return Math.round((meanRating - 3) * 5);
}

function confidenceFromGap(gap: number): Confidence {
  if (gap >= 20) {
    return "High";
  }

  if (gap >= 10) {
    return "Medium";
  }

  return "Low";
}

function composeNextStep(user: UserProfile, variant: UiVariant, confidence: Confidence): string {
  const sampleSize = confidenceWeight[confidence] * 10;
  return `Expose ${variant.label} to ${sampleSize}% of ${user.segment.toLowerCase()} traffic, then collect one-click fit feedback.`;
}

function mostFrequent(values: string[]): string {
  const counts = new Map<string, number>();
  for (const value of values) {
    counts.set(value, (counts.get(value) ?? 0) + 1);
  }

  let winner = "None yet";
  let winnerCount = 0;
  for (const [value, count] of counts.entries()) {
    if (count > winnerCount || (count === winnerCount && value.localeCompare(winner) < 0)) {
      winner = value;
      winnerCount = count;
    }
  }

  return winner;
}

function average(values: number[]): number {
  if (values.length === 0) {
    return 0;
  }

  return roundTo(values.reduce((sum, value) => sum + value, 0) / values.length, 1);
}

function roundTo(value: number, decimals: number): number {
  const factor = 10 ** decimals;
  return Math.round(value * factor) / factor;
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

function normalize(value: string): string {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
}
