"use client"

import React, { useState, useMemo } from "react"
import { ChevronDown as ChevronDownIcon } from "@carbon/icons-react"
import { SIDEBAR_CONFIG, ANIMATION } from "../domain/config"
import { MenuItemT, MenuSectionT } from "../domain/types"
import { getSidebarContent } from "./content-map"
import { SearchContainer, AvatarCircle } from "./components"

interface SectionTitleProps {
    title: string
    onToggleCollapse: () => void
    isCollapsed: boolean
}

export function SectionTitle({
    title,
    onToggleCollapse,
    isCollapsed,
}: SectionTitleProps) {
    if (isCollapsed) {
        return (
            <div className="w-full flex justify-center transition-all duration-500" style={{ transitionTimingFunction: ANIMATION.SPRING_EASING }}>
                <button
                    type="button"
                    onClick={onToggleCollapse}
                    className="flex items-center justify-center rounded-lg size-10 min-w-10 transition-all duration-500 hover:bg-background-accent text-muted-foreground hover:text-foreground"
                    style={{ transitionTimingFunction: ANIMATION.SPRING_EASING }}
                    aria-label="Expand sidebar"
                >
                    <span className="inline-block rotate-180">
                        <ChevronDownIcon size={16} />
                    </span>
                </button>
            </div>
        )
    }

    return (
        <div className="w-full overflow-hidden transition-all duration-500" style={{ transitionTimingFunction: ANIMATION.SPRING_EASING }}>
            <div className="flex items-center justify-between">
                <div className="flex items-center h-10">
                    <div className="px-2 py-1">
                        <div className="font-['Lexend:SemiBold',sans-serif] text-[18px] text-foreground leading-[27px]">
                            {title}
                        </div>
                    </div>
                </div>
                <button
                    type="button"
                    onClick={onToggleCollapse}
                    className="flex items-center justify-center rounded-lg size-8 transition-colors hover:bg-background-accent text-muted-foreground hover:text-foreground"
                    aria-label="Collapse sidebar"
                >
                    <ChevronDownIcon size={16} />
                </button>
            </div>
        </div>
    )
}

interface MenuItemProps {
    item: MenuItemT
    isExpanded?: boolean
    onToggle?: () => void
    onItemClick?: () => void
    isCollapsed?: boolean
}

export function MenuItem({
    item,
    isExpanded,
    onToggle,
    onItemClick,
    isCollapsed,
}: MenuItemProps) {
    const handleClick = () => {
        if (item.hasDropdown && onToggle) onToggle()
        else onItemClick?.()
    }

    return (
        <div
            className={`relative shrink-0 transition-all duration-500 ${isCollapsed ? "w-full flex justify-center" : "w-full"
                }`}
            style={{ transitionTimingFunction: ANIMATION.SPRING_EASING }}
        >
            <div
                className={`rounded-lg cursor-pointer transition-all duration-500 flex items-center relative ${item.isActive ? "bg-background-accent" : "hover:bg-background-accent"
                    } ${isCollapsed ? "w-10 min-w-10 h-10 justify-center p-4" : "w-full h-10 px-4 py-2"}`}
                style={{ transitionTimingFunction: ANIMATION.SPRING_EASING }}
                onClick={handleClick}
                title={isCollapsed ? item.label : undefined}
            >
                <div className="flex items-center justify-center shrink-0">{item.icon}</div>

                <div
                    className={`flex-1 relative transition-opacity duration-500 overflow-hidden ${isCollapsed ? "opacity-0 w-0" : "opacity-100 ml-3"
                        }`}
                    style={{ transitionTimingFunction: ANIMATION.SPRING_EASING }}
                >
                    <div className="font-['Lexend:Regular',sans-serif] text-[14px] text-foreground leading-[20px] truncate">
                        {item.label}
                    </div>
                </div>

                {item.hasDropdown && (
                    <div
                        className={`flex items-center justify-center shrink-0 transition-opacity duration-500 ${isCollapsed ? "opacity-0 w-0" : "opacity-100 ml-2"
                            }`}
                        style={{ transitionTimingFunction: ANIMATION.SPRING_EASING }}
                    >
                        <ChevronDownIcon
                            size={16}
                            className="text-foreground transition-transform duration-500"
                            style={{
                                transitionTimingFunction: ANIMATION.SPRING_EASING,
                                transform: isExpanded ? "rotate(180deg)" : "rotate(0deg)",
                            }}
                        />
                    </div>
                )}
            </div>
        </div>
    )
}

interface SubMenuItemProps {
    item: MenuItemT
    onItemClick?: () => void
}

export function SubMenuItem({ item, onItemClick }: SubMenuItemProps) {
    return (
        <div className="w-full pl-9 pr-1 py-px">
            <div
                className="h-10 w-full rounded-lg cursor-pointer transition-colors hover:bg-background-accent flex items-center px-3 py-1"
                onClick={onItemClick}
            >
                <div className="flex-1 min-w-0">
                    <div className="font-['Lexend:Regular',sans-serif] text-[14px] text-foreground leading-[18px] truncate">
                        {item.label}
                    </div>
                </div>
            </div>
        </div>
    )
}

interface MenuSectionProps {
    section: MenuSectionT
    expandedItems: Set<string>
    onToggleExpanded: (itemKey: string) => void
    isCollapsed?: boolean
}

export function MenuSection({
    section,
    expandedItems,
    onToggleExpanded,
    isCollapsed,
}: MenuSectionProps) {
    return (
        <div className="flex flex-col w-full">
            <div
                className={`relative shrink-0 w-full transition-all duration-500 overflow-hidden ${isCollapsed ? "h-0 opacity-0" : "h-10 opacity-100"
                    }`}
                style={{ transitionTimingFunction: ANIMATION.SPRING_EASING }}
            >
                <div className="flex items-center h-10 px-4">
                    <div className="font-['Lexend:Regular',sans-serif] text-[14px] text-muted-foreground">
                        {section.title}
                    </div>
                </div>
            </div>

            {section.items.map((item, index) => {
                const itemKey = `${section.title}-${index}`
                const isExpanded = expandedItems.has(itemKey)
                return (
                    <div key={itemKey} className="w-full flex flex-col">
                        <MenuItem
                            item={item}
                            isExpanded={isExpanded}
                            onToggle={() => onToggleExpanded(itemKey)}
                            onItemClick={() => console.log(`Clicked ${item.label}`)}
                            isCollapsed={isCollapsed}
                        />
                        {isExpanded && item.children && !isCollapsed && (
                            <div className="flex flex-col gap-1 mb-2">
                                {item.children.map((child, childIndex) => (
                                    <SubMenuItem
                                        key={`${itemKey}-${childIndex}`}
                                        item={child}
                                        onItemClick={() => console.log(`Clicked ${child.label}`)}
                                    />
                                ))}
                            </div>
                        )}
                    </div>
                )
            })}
        </div>
    )
}

interface DetailSidebarProps {
    activeSection: string
    isVisible: boolean
}

export function DetailSidebar({ activeSection, isVisible }: DetailSidebarProps) {
    const [expandedItems, setExpandedItems] = useState<Set<string>>(new Set())
    const [isCollapsed, setIsCollapsed] = useState(false)
    const content = useMemo(() => getSidebarContent(activeSection), [activeSection])

    const toggleExpanded = (itemKey: string) => {
        setExpandedItems((prev) => {
            const next = new Set(prev)
            if (next.has(itemKey)) next.delete(itemKey)
            else next.add(itemKey)
            return next
        })
    }

    const toggleCollapse = () => setIsCollapsed((s) => !s)

    return (
        <aside
            className={`bg-background flex flex-col gap-4 items-start rounded-r-2xl transition-all duration-300 h-screen ${isVisible
                ? "w-80 p-4"
                : "w-0 min-w-0 p-0 overflow-hidden"
                }`}
            style={{
                transitionTimingFunction: "cubic-bezier(0.68, -0.55, 0.265, 1.55)",
                transitionProperty: "width, padding"
            }}
        >
            {isVisible && (
                <>
                    <SectionTitle title={content.title} onToggleCollapse={toggleCollapse} isCollapsed={isCollapsed} />
                    <SearchContainer isCollapsed={isCollapsed} />
                </>
            )}

            {isVisible && (
                <div
                    className={`flex flex-col w-full overflow-y-auto transition-all duration-500 ${isCollapsed ? "gap-2 items-center" : "gap-4 items-start"
                        }`}
                    style={{ transitionTimingFunction: ANIMATION.SPRING_EASING }}
                >
                    {content.sections.map((section, index) => (
                        <MenuSection
                            key={`${activeSection}-${index}`}
                            section={section}
                            expandedItems={expandedItems}
                            onToggleExpanded={toggleExpanded}
                            isCollapsed={isCollapsed}
                        />
                    ))}
                </div>
            )}

            {isVisible && !isCollapsed && SIDEBAR_CONFIG.SHOW_USER_PROFILE && (
                <div className="w-full mt-auto pt-2 border-t border-border">
                    <div className="flex items-center gap-2 px-2 py-2">
                        <AvatarCircle />
                        <div className="font-['Lexend:Regular',sans-serif] text-[14px] text-foreground">Text content</div>
                        <button
                            type="button"
                            className="ml-auto size-8 rounded-md flex items-center justify-center hover:bg-background-accent"
                            aria-label="More"
                        >
                            <svg className="size-4" viewBox="0 0 16 16" fill="none">
                                <circle cx="4" cy="8" r="1" fill="#FAFAFA" />
                                <circle cx="8" cy="8" r="1" fill="#FAFAFA" />
                                <circle cx="12" cy="8" r="1" fill="#FAFAFA" />
                            </svg>
                        </button>
                    </div>
                </div>
            )}
        </aside>
    )
}
