import type { AnalyticsEvent, FeatureFlag, FeedbackRecord, UserProfile } from "../types.js";

export const demoGeneratedAt = "2026-02-18T15:30:00.000Z";

export const users: UserProfile[] = [
  {
    id: "usr-ava-001",
    displayName: "Ava Chen",
    role: "Founder",
    account: "Brightleaf Studio",
    segment: "New Builder",
    region: "US-West",
    plan: "Trial",
    goals: ["ship an activation checklist", "understand the next setup step", "avoid blank-state confusion"],
    signals: {
      sessionsLast30Days: 4,
      activationScore: 32,
      collaborationScore: 18,
      automationReadiness: 22,
      churnRisk: 0.47,
      lastFeedback: "neutral"
    }
  },
  {
    id: "usr-marco-002",
    displayName: "Marco Silva",
    role: "Operations Lead",
    account: "Northstar Kitchens",
    segment: "Workflow Owner",
    region: "US-East",
    plan: "Growth",
    goals: ["coordinate handoff reviews", "reduce shared process drift", "keep collaborators aligned"],
    signals: {
      sessionsLast30Days: 16,
      activationScore: 71,
      collaborationScore: 86,
      automationReadiness: 48,
      churnRisk: 0.18,
      lastFeedback: "positive"
    }
  },
  {
    id: "usr-priya-003",
    displayName: "Priya Raman",
    role: "Automation Architect",
    account: "Lattice Orchard",
    segment: "Power Automator",
    region: "EU-Central",
    plan: "Enterprise",
    goals: ["batch advanced automation edits", "inspect high volume changes", "tune reusable workflows"],
    signals: {
      sessionsLast30Days: 29,
      activationScore: 91,
      collaborationScore: 64,
      automationReadiness: 93,
      churnRisk: 0.08,
      lastFeedback: "positive"
    }
  },
  {
    id: "usr-lena-004",
    displayName: "Lena Brooks",
    role: "VP Product",
    account: "Cascade Goods",
    segment: "Executive Sponsor",
    region: "US-Central",
    plan: "Enterprise",
    goals: ["scan portfolio visibility", "review summary outcomes", "spot adoption blockers"],
    signals: {
      sessionsLast30Days: 9,
      activationScore: 78,
      collaborationScore: 59,
      automationReadiness: 52,
      churnRisk: 0.15,
      lastFeedback: "neutral"
    }
  },
  {
    id: "usr-omar-005",
    displayName: "Omar Diaz",
    role: "Program Manager",
    account: "Quiet Harbor Labs",
    segment: "At-Risk Evaluator",
    region: "LATAM",
    plan: "Trial",
    goals: ["recover activation momentum", "see a lower confidence path", "confirm value before renewal"],
    signals: {
      sessionsLast30Days: 2,
      activationScore: 24,
      collaborationScore: 31,
      automationReadiness: 28,
      churnRisk: 0.73,
      lastFeedback: "negative"
    }
  },
  {
    id: "usr-tess-006",
    displayName: "Tess Morgan",
    role: "Customer Success Lead",
    account: "Bluebird Supply",
    segment: "Workflow Owner",
    region: "APAC",
    plan: "Growth",
    goals: ["improve collaboration rituals", "summarize handoff state", "coach teammates through setup"],
    signals: {
      sessionsLast30Days: 13,
      activationScore: 67,
      collaborationScore: 79,
      automationReadiness: 43,
      churnRisk: 0.22,
      lastFeedback: "positive"
    }
  }
];

export const featureFlags: FeatureFlag[] = [
  {
    id: "workspace-shell",
    name: "Workspace Shell",
    description: "Controls the first screen structure a user sees after sign-in.",
    defaultVariantId: "guided-launchpad",
    variants: [
      {
        id: "guided-launchpad",
        label: "Guided Launchpad",
        tone: "Calm coach",
        layout: "Single-track checklist with one primary action and a context rail.",
        microcopy: "Pick up with the next useful setup step.",
        accent: "#72e0d1",
        recommendedFor: ["New Builder", "At-Risk Evaluator", "activation", "retention", "low confidence"]
      },
      {
        id: "team-command-center",
        label: "Team Command Center",
        tone: "Shared operating rhythm",
        layout: "Collaborative board with owner lanes, blockers, and recent decisions.",
        microcopy: "Keep the team moving from the same source of truth.",
        accent: "#a78bfa",
        recommendedFor: ["Workflow Owner", "collaboration", "handoff", "shared process"]
      },
      {
        id: "power-grid",
        label: "Power Grid",
        tone: "Dense builder console",
        layout: "Multi-panel editor for advanced actions, diffs, and batch previews.",
        microcopy: "Review many changes without losing precision.",
        accent: "#fbbf24",
        recommendedFor: ["Power Automator", "automation", "advanced", "high volume"]
      },
      {
        id: "executive-brief",
        label: "Executive Brief",
        tone: "Outcome snapshot",
        layout: "Portfolio overview with trend cards and adoption risks above the fold.",
        microcopy: "Scan what changed, what matters, and where to intervene.",
        accent: "#fb7185",
        recommendedFor: ["Executive Sponsor", "visibility", "summary", "portfolio"]
      }
    ]
  },
  {
    id: "assistant-density",
    name: "Assistant Density",
    description: "Adjusts how much AI assistance is visible in the main workflow.",
    defaultVariantId: "next-best-card",
    variants: [
      {
        id: "next-best-card",
        label: "Next-Best Card",
        tone: "Simple and reassuring",
        layout: "One recommendation card with rationale and a dismiss option.",
        microcopy: "Try this because it removes the most setup friction.",
        accent: "#67e8f9",
        recommendedFor: ["New Builder", "At-Risk Evaluator", "activation", "retention", "low confidence"]
      },
      {
        id: "explainable-stack",
        label: "Explainable Stack",
        tone: "Transparent collaborator",
        layout: "Ranked suggestions with owner impact, dependency notes, and handoff timing.",
        microcopy: "Compare suggestions before routing work to the team.",
        accent: "#c4b5fd",
        recommendedFor: ["Workflow Owner", "collaboration", "handoff", "shared process"]
      },
      {
        id: "automation-console",
        label: "Automation Console",
        tone: "Fast technical operator",
        layout: "Compact queue of rules, approvals, and batch-run simulations.",
        microcopy: "Bundle safe changes and inspect the edge cases.",
        accent: "#fde047",
        recommendedFor: ["Power Automator", "automation", "advanced", "high volume"]
      },
      {
        id: "outcome-briefing",
        label: "Outcome Briefing",
        tone: "Executive summary",
        layout: "Short digest of adoption movement, risks, and recommended sponsor actions.",
        microcopy: "Understand impact without opening every workflow.",
        accent: "#fda4af",
        recommendedFor: ["Executive Sponsor", "visibility", "summary", "portfolio"]
      }
    ]
  },
  {
    id: "feedback-cadence",
    name: "Feedback Cadence",
    description: "Controls when the product asks whether a personalized experience fits.",
    defaultVariantId: "pulse-after-task",
    variants: [
      {
        id: "pulse-after-task",
        label: "Pulse After Task",
        tone: "Lightweight check-in",
        layout: "Single-question feedback prompt after a meaningful completion event.",
        microcopy: "Was this the right next step for you?",
        accent: "#5eead4",
        recommendedFor: ["New Builder", "At-Risk Evaluator", "activation", "low confidence", "retention"]
      },
      {
        id: "weekly-retrospective",
        label: "Weekly Retrospective",
        tone: "Team learning loop",
        layout: "Weekly prompt that asks owners to rate fit across collaborators.",
        microcopy: "Tell us what helped the team move faster this week.",
        accent: "#ddd6fe",
        recommendedFor: ["Workflow Owner", "collaboration", "handoff", "shared process"]
      },
      {
        id: "signal-stream",
        label: "Signal Stream",
        tone: "Continuous tuning",
        layout: "Inline thumbs and event annotations next to high-volume automation actions.",
        microcopy: "Mark which patterns should repeat next time.",
        accent: "#facc15",
        recommendedFor: ["Power Automator", "automation", "advanced", "high volume"]
      },
      {
        id: "executive-digest",
        label: "Executive Digest",
        tone: "Periodic sponsor pulse",
        layout: "Monthly rating attached to adoption summary and sponsor recommendations.",
        microcopy: "Confirm whether the experience matches the outcome you sponsor.",
        accent: "#f9a8d4",
        recommendedFor: ["Executive Sponsor", "visibility", "summary", "portfolio"]
      }
    ]
  }
];

export const analyticsEvents: AnalyticsEvent[] = [
  {
    id: "evt-001",
    userId: "usr-ava-001",
    type: "activation_step_completed",
    timestamp: "2026-02-17T16:20:00.000Z",
    flagId: "workspace-shell",
    variantId: "guided-launchpad",
    value: 1,
    metadata: { step: "connected_sample_workflow", source: "local-demo" }
  },
  {
    id: "evt-002",
    userId: "usr-marco-002",
    type: "collaboration_reviewed",
    timestamp: "2026-02-17T18:05:00.000Z",
    flagId: "assistant-density",
    variantId: "explainable-stack",
    value: 3,
    metadata: { collaborators: 5, source: "local-demo" }
  },
  {
    id: "evt-003",
    userId: "usr-priya-003",
    type: "automation_batch_previewed",
    timestamp: "2026-02-18T09:45:00.000Z",
    flagId: "workspace-shell",
    variantId: "power-grid",
    value: 12,
    metadata: { rulesPreviewed: 12, source: "local-demo" }
  },
  {
    id: "evt-004",
    userId: "usr-lena-004",
    type: "portfolio_summary_opened",
    timestamp: "2026-02-18T11:10:00.000Z",
    flagId: "assistant-density",
    variantId: "outcome-briefing",
    value: 1,
    metadata: { summaryCards: 4, source: "local-demo" }
  },
  {
    id: "evt-005",
    userId: "usr-omar-005",
    type: "activation_recovery_started",
    timestamp: "2026-02-18T12:30:00.000Z",
    flagId: "feedback-cadence",
    variantId: "pulse-after-task",
    value: 1,
    metadata: { source: "local-demo", recoveryPath: true }
  },
  {
    id: "evt-006",
    userId: "usr-tess-006",
    type: "team_handoff_completed",
    timestamp: "2026-02-18T13:15:00.000Z",
    flagId: "feedback-cadence",
    variantId: "weekly-retrospective",
    value: 2,
    metadata: { teammates: 6, source: "local-demo" }
  }
];

export const feedbackRecords: FeedbackRecord[] = [
  {
    id: "fb-001",
    userId: "usr-ava-001",
    variantId: "guided-launchpad",
    rating: 4,
    sentiment: "positive",
    comment: "The single next step made setup feel less open-ended.",
    createdAt: "2026-02-17T16:25:00.000Z"
  },
  {
    id: "fb-002",
    userId: "usr-marco-002",
    variantId: "team-command-center",
    rating: 5,
    sentiment: "positive",
    comment: "Owner lanes made the handoff conversation easier.",
    createdAt: "2026-02-17T19:05:00.000Z"
  },
  {
    id: "fb-003",
    userId: "usr-priya-003",
    variantId: "automation-console",
    rating: 5,
    sentiment: "positive",
    comment: "Batch previews match how I review automations.",
    createdAt: "2026-02-18T10:30:00.000Z"
  },
  {
    id: "fb-004",
    userId: "usr-omar-005",
    variantId: "power-grid",
    rating: 2,
    sentiment: "negative",
    comment: "The dense layout was too much for an evaluation session.",
    createdAt: "2026-02-18T12:40:00.000Z"
  },
  {
    id: "fb-005",
    userId: "usr-lena-004",
    variantId: "executive-brief",
    rating: 4,
    sentiment: "positive",
    comment: "The overview was enough to decide where to follow up.",
    createdAt: "2026-02-18T11:20:00.000Z"
  }
];
