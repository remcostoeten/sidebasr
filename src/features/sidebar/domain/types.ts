import React from "react"

export interface MenuItemT {
    icon?: React.ReactNode
    label: string
    hasDropdown?: boolean
    isActive?: boolean
    children?: MenuItemT[]
    tooltip?: string
    id?: string
}

export interface MenuSectionT {
    title: string
    items: MenuItemT[]
}

export interface SidebarContent {
    title: string
    sections: MenuSectionT[]
}
