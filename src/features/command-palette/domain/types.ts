import React from "react"

export interface SearchItem {
    id: string
    title: string
    description: string
    category: string
    icon: React.ReactNode
    badge?: string
}

export interface CommandPaletteHandle {
    open: () => void
    close: () => void
}
