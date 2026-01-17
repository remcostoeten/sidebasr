"use client"

import React, { useMemo } from "react"
import { useTheme } from "next-themes"
import {
    Dashboard,
    Task,
    Folder,
    Calendar as CalendarIcon,
    UserMultiple,
    Analytics,
    DocumentAdd,
    Search as SearchIcon,
    Settings as SettingsIcon,
    Light,
    Asleep,
} from "@carbon/icons-react"
import { SIDEBAR_CONFIG, ANIMATION } from "../domain/config"
import { InterfacesLogoSquare, AvatarCircle } from "./components"

interface IconNavButtonProps {
    children: React.ReactNode
    isActive?: boolean
    onClick?: () => void
    tooltip?: string
}

export function IconNavButton({
    children,
    isActive = false,
    onClick,
    tooltip,
}: IconNavButtonProps) {
    return (
        <div className="relative group">
            <button
                type="button"
                className={`flex items-center justify-center rounded-lg size-10 min-w-10 transition-colors duration-500
          ${isActive ? "bg-background-accent text-foreground" : "hover:bg-background-accent text-muted-foreground hover:text-foreground"}`}
                style={{ transitionTimingFunction: ANIMATION.SPRING_EASING }}
                onClick={onClick}
            >
                {children}
            </button>
            {tooltip && (
                <div className="absolute left-full ml-2 top-1/2 -translate-y-1/2 bg-background text-foreground text-xs px-2 py-1 rounded-md opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap z-50 border border-border">
                    {tooltip}
                </div>
            )}
        </div>
    )
}

interface IconNavigationProps {
    activeSection: string
    onSectionChange: (section: string) => void
    isRightSidebarVisible: boolean
    onToggleRightSidebar: () => void
    onSearchClick?: () => void
}

export function IconNavigation({
    activeSection,
    onSectionChange,
    isRightSidebarVisible,
    onToggleRightSidebar,
    onSearchClick,
}: IconNavigationProps) {
    const { setTheme, theme } = useTheme()

    const navItems = useMemo(() => [
        { id: "dashboard", icon: <Dashboard size={16} />, label: "Dashboard", tooltip: "Dashboard" },
        { id: "tasks", icon: <Task size={16} />, label: "Tasks", tooltip: "Tasks" },
        { id: "projects", icon: <Folder size={16} />, label: "Projects", tooltip: "Projects" },
        { id: "calendar", icon: <CalendarIcon size={16} />, label: "Calendar", tooltip: "Calendar" },
        { id: "teams", icon: <UserMultiple size={16} />, label: "Teams", tooltip: "Teams" },
        { id: "analytics", icon: <Analytics size={16} />, label: "Analytics", tooltip: "Analytics" },
        { id: "files", icon: <DocumentAdd size={16} />, label: "Files", tooltip: "Files" },
    ], [])

    return (
        <aside className="bg-background flex flex-col gap-2 items-center p-4 w-16 h-screen border-r border-border rounded-l-2xl">
            {/* Logo */}
            <div className="mb-2 size-10 flex items-center justify-center">
                <div className="size-7">
                    <InterfacesLogoSquare />
                </div>
            </div>

            {/* Search Button - controlled by configuration */}
            {SIDEBAR_CONFIG.SHOW_SEARCH && (
                <IconNavButton onClick={onSearchClick} tooltip="Search (⌘K)">
                    <SearchIcon size={16} />
                </IconNavButton>
            )}

            {/* Navigation Icons */}
            <div className="flex flex-col gap-2 w-full items-center">
                {navItems.filter(item => !SIDEBAR_CONFIG.HIDE_SECTIONS.includes(item.id)).map((item) => (
                    <IconNavButton
                        key={item.id}
                        isActive={activeSection === item.id}
                        onClick={() => onSectionChange(item.id)}
                        tooltip={SIDEBAR_CONFIG.SHOW_TOOLTIPS ? item.tooltip : undefined}
                    >
                        {item.icon}
                    </IconNavButton>
                ))}
            </div>

            <div className="flex-1" />

            {/* Toggle button for right sidebar - only show if detail sidebar is enabled */}
            {SIDEBAR_CONFIG.SHOW_DETAIL_SIDEBAR && (
                <div className="flex flex-col gap-2 w-full items-center mb-2">
                    <IconNavButton onClick={onToggleRightSidebar} tooltip={isRightSidebarVisible ? "Hide sidebar" : "Show sidebar"}>
                        <svg
                            className={`transition-transform duration-300 ${isRightSidebarVisible ? 'rotate-180' : ''}`}
                            width="16"
                            height="16"
                            viewBox="0 0 16 16"
                            fill="none"
                            style={{
                                transitionTimingFunction: "cubic-bezier(0.68, -0.55, 0.265, 1.55)"
                            }}
                        >
                            <path
                                d="M6 4L10 8L6 12"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />
                        </svg>
                    </IconNavButton>
                </div>
            )}

            {/* Bottom section */}
            <div className="flex flex-col gap-2 w-full items-center">
                <IconNavButton isActive={activeSection === "settings"} onClick={() => onSectionChange("settings")} tooltip={SIDEBAR_CONFIG.SHOW_TOOLTIPS ? "Settings" : undefined}>
                    <SettingsIcon size={16} />
                </IconNavButton>
                {SIDEBAR_CONFIG.SHOW_USER_PROFILE && (
                    <div className="relative group">
                        <div className="size-8">
                            <AvatarCircle />
                        </div>
                        {SIDEBAR_CONFIG.SHOW_TOOLTIPS && (
                            <div className="absolute left-full ml-2 top-1/2 -translate-y-1/2 bg-background text-foreground text-xs px-2 py-1 rounded-md opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap z-50 border border-border">
                                Profile
                            </div>
                        )}
                    </div>
                )}
            </div>

            {/* Theme Toggle */}
            <div className="flex flex-col gap-2 w-full items-center mb-2">
                <IconNavButton
                    onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                    tooltip={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
                >
                    {theme === 'dark' ? <Light size={16} /> : <Asleep size={16} />}
                </IconNavButton>
            </div>
        </aside>
    )
}
