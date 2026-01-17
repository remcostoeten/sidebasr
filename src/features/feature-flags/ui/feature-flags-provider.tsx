"use client"

import React, { useContext, useMemo } from "react"
import { FeatureFlags } from "../domain/types"
import { flags as defaultFlags } from "../domain/flags"
import { FeatureFlagsContext } from "../domain/context"

interface FeatureFlagsProviderProps {
    flags?: FeatureFlags
    children: React.ReactNode
}

export function FeatureFlagsProvider({ flags = defaultFlags, children }: FeatureFlagsProviderProps) {
    const value = useMemo(() => flags, [flags])
    return <FeatureFlagsContext.Provider value={value}>{children}</FeatureFlagsContext.Provider>
}

export function useFeatureFlag(key: keyof FeatureFlags): boolean {
    const value = useContext(FeatureFlagsContext)
    return value[key]
}
