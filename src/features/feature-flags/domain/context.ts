"use client"

import { createContext } from "react"
import { FeatureFlags } from "./types"
import { flags as defaultFlags } from "./flags"

export type FeatureFlagsContextValue = FeatureFlags

export const FeatureFlagsContext = createContext<FeatureFlagsContextValue>(defaultFlags)
