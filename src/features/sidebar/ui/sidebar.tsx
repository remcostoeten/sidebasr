"use client"

import React, { useState, useCallback, useEffect } from "react"
import { SIDEBAR_CONFIG } from "../domain/config"
import { IconNavigation } from "./icon-navigation"
import { DetailSidebar } from "./detail-sidebar"

interface TwoLevelSidebarProps {
    onSearchClick?: () => void
}

function TwoLevelSidebar({ onSearchClick }: TwoLevelSidebarProps) {
    const [activeSection, setActiveSection] = useState<string>(SIDEBAR_CONFIG.DEFAULT_SECTION)
    const [isRightSidebarVisible, setIsRightSidebarVisible] = useState<boolean>(SIDEBAR_CONFIG.DEFAULT_OPEN)

    const toggleRightSidebar = useCallback(() => {
        setIsRightSidebarVisible(prev => !prev)
    }, [])

    const handleSectionChange = useCallback((section: string) => {
        setActiveSection(section)
    }, [])

    // Keyboard event handler - only active if detail sidebar is enabled
    useEffect(() => {
        if (!SIDEBAR_CONFIG.SHOW_DETAIL_SIDEBAR || !SIDEBAR_CONFIG.ENABLE_KEYBOARD_NAV) return

        const handleKeyDown = (event: KeyboardEvent) => {
            // Early return for non-target keys
            if (event.key.toLowerCase() !== SIDEBAR_CONFIG.KEYBOARD_SHORTCUTS.TOGGLE_SIDEBAR) return
            if (!(event.ctrlKey || event.metaKey)) return

            event.preventDefault()
            toggleRightSidebar()
        }

        // Add event listener with passive: false for preventDefault
        document.addEventListener('keydown', handleKeyDown, { passive: false })

        // Cleanup
        return () => {
            document.removeEventListener('keydown', handleKeyDown)
        }
    }, [toggleRightSidebar])

    return (
        <div className="flex flex-row">
            <IconNavigation
                activeSection={activeSection}
                onSectionChange={handleSectionChange}
                isRightSidebarVisible={isRightSidebarVisible}
                onToggleRightSidebar={toggleRightSidebar}
                onSearchClick={onSearchClick}
            />
            {SIDEBAR_CONFIG.SHOW_DETAIL_SIDEBAR && (
                <DetailSidebar
                    activeSection={activeSection}
                    isVisible={isRightSidebarVisible}
                />
            )}
        </div>
    )
}

interface SidebarProps {
    onSearchClick?: () => void
}

export function Sidebar({ onSearchClick }: SidebarProps) {
    return (
        <div className="bg-background text-foreground h-screen transition-colors duration-300">
            <TwoLevelSidebar onSearchClick={onSearchClick} />
        </div>
    )
}
