"use client"

import React, { useState } from "react"
import { Search as SearchIcon, User as UserIcon } from "@carbon/icons-react"
import { ANIMATION, SVG_PATHS } from "../domain/config"

export function InterfacesLogoSquare() {
    return (
        <div className="aspect-[24/24] grow min-h-px min-w-px overflow-clip relative shrink-0 text-foreground">
            <div className="absolute aspect-[24/16] left-0 right-0 top-1/2 -translate-y-1/2">
                <svg className="block size-full" fill="none" viewBox="0 0 24 16">
                    <g>
                        <path d={SVG_PATHS.p36880f80} fill="currentColor" />
                        <path d={SVG_PATHS.p355df480} fill="currentColor" />
                        <path d={SVG_PATHS.pfa0d600} fill="currentColor" />
                    </g>
                </svg>
            </div>
        </div>
    )
}

export function AvatarCircle() {
    return (
        <div className="relative rounded-full shrink-0 size-8 bg-background">
            <div className="flex items-center justify-center size-8">
                <UserIcon size={16} className="text-foreground" />
            </div>
            <div
                aria-hidden="true"
                className="absolute inset-0 rounded-full border border-border pointer-events-none"
            />
        </div>
    )
}

interface SearchContainerProps {
    isCollapsed?: boolean
}

export function SearchContainer({ isCollapsed = false }: SearchContainerProps) {
    const [searchValue, setSearchValue] = useState("")

    return (
        <div
            className={`relative shrink-0 transition-all duration-500 ${isCollapsed ? "w-full flex justify-center" : "w-full"
                }`}
            style={{ transitionTimingFunction: ANIMATION.SPRING_EASING }}
        >
            <div
                className={`bg-background h-10 relative rounded-lg flex items-center transition-all duration-500 ${isCollapsed ? "w-10 min-w-10 justify-center" : "w-full"
                    }`}
                style={{ transitionTimingFunction: ANIMATION.SPRING_EASING }}
            >
                <div
                    className={`flex items-center justify-center shrink-0 transition-all duration-500 ${isCollapsed ? "p-1" : "px-1"
                        }`}
                    style={{ transitionTimingFunction: ANIMATION.SPRING_EASING }}
                >
                    <div className="size-8 flex items-center justify-center">
                        <SearchIcon size={16} className="text-foreground" />
                    </div>
                </div>

                <div
                    className={`flex-1 relative transition-opacity duration-500 overflow-hidden ${isCollapsed ? "opacity-0 w-0" : "opacity-100"
                        }`}
                    style={{ transitionTimingFunction: ANIMATION.SPRING_EASING }}
                >
                    <div className="flex flex-col justify-center size-full">
                        <div className="flex flex-col gap-2 items-start justify-center pr-2 py-1 w-full">
                            <input
                                type="text"
                                placeholder="Search..."
                                value={searchValue}
                                onChange={(e) => setSearchValue(e.target.value)}
                                className="w-full bg-transparent border-none outline-none font-['Lexend:Regular',sans-serif] text-[14px] text-foreground placeholder:text-muted-foreground leading-[20px]"
                                tabIndex={isCollapsed ? -1 : 0}
                            />
                        </div>
                    </div>
                </div>

                <div
                    aria-hidden="true"
                    className="absolute inset-0 rounded-lg border border-border pointer-events-none"
                />
            </div>
        </div>
    )
}
