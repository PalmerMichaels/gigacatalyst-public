export type Segment =
  | "New Builder"
  | "Workflow Owner"
  | "Power Automator"
  | "Executive Sponsor"
  | "At-Risk Evaluator";

export type PlanTier = "Trial" | "Growth" | "Enterprise";
export type FeedbackSentiment = "positive" | "neutral" | "negative";
export type Confidence = "Low" | "Medium" | "High";

export interface UserSignals {
  sessionsLast30Days: number;
  activationScore: number;
  collaborationScore: number;
  automationReadiness: number;
  churnRisk: number;
  lastFeedback: FeedbackSentiment;
}

export interface UserProfile {
  id: string;
  displayName: string;
  role: string;
  account: string;
  segment: Segment;
  region: string;
  plan: PlanTier;
  goals: string[];
  signals: UserSignals;
}

export interface UiVariant {
  id: string;
  label: string;
  tone: string;
  layout: string;
  microcopy: string;
  accent: string;
  recommendedFor: string[];
}

export interface FeatureFlag {
  id: string;
  name: string;
  description: string;
  defaultVariantId: string;
  variants: UiVariant[];
}

export interface AnalyticsEvent {
  id: string;
  userId: string;
  type: string;
  timestamp: string;
  flagId?: string;
  variantId?: string;
  value: number;
  metadata: Record<string, string | number | boolean>;
}

export interface FeedbackRecord {
  id: string;
  userId: string;
  variantId: string;
  rating: 1 | 2 | 3 | 4 | 5;
  sentiment: FeedbackSentiment;
  comment: string;
  createdAt: string;
}

export interface Recommendation {
  userId: string;
  userName: string;
  segment: Segment;
  flagId: string;
  flagName: string;
  variantId: string;
  variantLabel: string;
  accent: string;
  score: number;
  confidence: Confidence;
  reasons: string[];
  nextStep: string;
}

export interface SegmentSummary {
  segment: Segment;
  userCount: number;
  averageActivation: number;
  averageChurnRisk: number;
  highConfidenceRecommendations: number;
  mostRecommendedVariant: string;
}

export interface MockIntegrationPacket {
  id: string;
  name: string;
  endpoint: string;
  description: string;
  recordCount: number;
  payload: Record<string, unknown>;
}

export interface DemoState {
  generatedAt: string;
  users: UserProfile[];
  featureFlags: FeatureFlag[];
  analyticsEvents: AnalyticsEvent[];
  feedback: FeedbackRecord[];
  recommendations: Recommendation[];
  segments: SegmentSummary[];
  integrations: MockIntegrationPacket[];
}
