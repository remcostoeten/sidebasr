export type FeatureFlagKey =
    | "commandPalette"
    | "rightSidebar"
    | "analyticsTab"
    | "projectsTab"

export type FeatureFlags = Record<FeatureFlagKey, boolean>
