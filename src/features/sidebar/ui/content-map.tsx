"use client"

import React from "react"
import {
    Dashboard,
    Task,
    Folder,
    Calendar as CalendarIcon,
    UserMultiple,
    Analytics,
    DocumentAdd,
    Settings as SettingsIcon,
    User as UserIcon,
    AddLarge,
    Filter,
    Time,
    InProgress,
    CheckmarkOutline,
    Flag,
    Archive,
    View,
    Report,
    StarFilled,
    Group,
    ChartBar,
    FolderOpen,
    Share,
    CloudUpload,
    Security,
    Notification,
    Integration,
} from "@carbon/icons-react"
import { SidebarContent } from "../domain/types"

export function getSidebarContent(activeSection: string): SidebarContent {
    const contentMap: Record<string, SidebarContent> = {
        dashboard: {
            title: "Dashboard",
            sections: [
                {
                    title: "Dashboard Types",
                    items: [
                        { icon: <View size={16} className="text-foreground" />, label: "Overview", isActive: true },
                        {
                            icon: <Dashboard size={16} className="text-foreground" />,
                            label: "Executive Summary",
                            hasDropdown: true,
                            children: [
                                { label: "Revenue Overview" },
                                { label: "Key Performance Indicators" },
                                { label: "Strategic Goals Progress" },
                                { label: "Department Highlights" },
                            ],
                        },
                        {
                            icon: <ChartBar size={16} className="text-foreground" />,
                            label: "Operations Dashboard",
                            hasDropdown: true,
                            children: [
                                { label: "Project Timeline" },
                                { label: "Resource Allocation" },
                                { label: "Team Performance" },
                                { label: "Capacity Planning" },
                            ],
                        },
                        {
                            icon: <Analytics size={16} className="text-foreground" />,
                            label: "Financial Dashboard",
                            hasDropdown: true,
                            children: [
                                { label: "Budget vs Actual" },
                                { label: "Cash Flow Analysis" },
                                { label: "Expense Breakdown" },
                                { label: "Profit & Loss Summary" },
                            ],
                        },
                    ],
                },
                {
                    title: "Report Summaries",
                    items: [
                        {
                            icon: <Report size={16} className="text-foreground" />,
                            label: "Weekly Reports",
                            hasDropdown: true,
                            children: [
                                { label: "Team Productivity: 87% ↑" },
                                { label: "Project Completion: 12/15" },
                                { label: "Budget Utilization: 73%" },
                                { label: "Client Satisfaction: 4.6/5" },
                            ],
                        },
                        {
                            icon: <StarFilled size={16} className="text-foreground" />,
                            label: "Monthly Insights",
                            hasDropdown: true,
                            children: [
                                { label: "Revenue Growth: +15.3%" },
                                { label: "New Clients: 24" },
                                { label: "Team Expansion: 8 hires" },
                                { label: "Cost Reduction: 7.2%" },
                            ],
                        },
                        {
                            icon: <View size={16} className="text-foreground" />,
                            label: "Quarterly Analysis",
                            hasDropdown: true,
                            children: [
                                { label: "Market Position: Improved" },
                                { label: "ROI: 23.4%" },
                                { label: "Customer Retention: 92%" },
                                { label: "Innovation Index: 8.7/10" },
                            ],
                        },
                    ],
                },
                {
                    title: "Business Intelligence",
                    items: [
                        {
                            icon: <ChartBar size={16} className="text-foreground" />,
                            label: "Performance Metrics",
                            hasDropdown: true,
                            children: [
                                { label: "Sales Conversion: 34.2%" },
                                { label: "Lead Response Time: 2.3h" },
                                { label: "Customer Lifetime Value: $4,280" },
                                { label: "Churn Rate: 3.1%" },
                            ],
                        },
                        {
                            icon: <Analytics size={16} className="text-foreground" />,
                            label: "Predictive Analytics",
                            hasDropdown: true,
                            children: [
                                { label: "Q4 Revenue Forecast: $2.4M" },
                                { label: "Resource Demand: High" },
                                { label: "Market Trends: Positive" },
                                { label: "Risk Assessment: Low" },
                            ],
                        },
                    ],
                },
            ],
        },

        tasks: {
            title: "Tasks",
            sections: [
                {
                    title: "Quick Actions",
                    items: [
                        { icon: <AddLarge size={16} className="text-foreground" />, label: "New task" },
                        { icon: <Filter size={16} className="text-foreground" />, label: "Filter tasks" },
                    ],
                },
                {
                    title: "My Tasks",
                    items: [
                        {
                            icon: <Time size={16} className="text-foreground" />,
                            label: "Due today",
                            hasDropdown: true,
                            children: [
                                { icon: <Flag size={14} className="text-foreground" />, label: "Review design mockups" },
                                { icon: <CheckmarkOutline size={14} className="text-foreground" />, label: "Update documentation" },
                                { icon: <InProgress size={14} className="text-foreground" />, label: "Test new feature" },
                            ],
                        },
                        {
                            icon: <InProgress size={16} className="text-foreground" />,
                            label: "In progress",
                            hasDropdown: true,
                            children: [
                                { icon: <Task size={14} className="text-foreground" />, label: "Implement user auth" },
                                { icon: <Task size={14} className="text-foreground" />, label: "Database migration" },
                            ],
                        },
                        {
                            icon: <CheckmarkOutline size={16} className="text-foreground" />,
                            label: "Completed",
                            hasDropdown: true,
                            children: [
                                { icon: <CheckmarkOutline size={14} className="text-foreground" />, label: "Fixed login bug" },
                                { icon: <CheckmarkOutline size={14} className="text-foreground" />, label: "Updated dependencies" },
                                { icon: <CheckmarkOutline size={14} className="text-foreground" />, label: "Code review completed" },
                            ],
                        },
                    ],
                },
                {
                    title: "Other",
                    items: [
                        {
                            icon: <Flag size={16} className="text-foreground" />,
                            label: "Priority tasks",
                            hasDropdown: true,
                            children: [
                                { icon: <Flag size={14} className="text-red-400" />, label: "Security update" },
                                { icon: <Flag size={14} className="text-orange-400" />, label: "Client presentation" },
                            ],
                        },
                        { icon: <Archive size={16} className="text-foreground" />, label: "Archived" },
                    ],
                },
            ],
        },

        projects: {
            title: "Projects",
            sections: [
                {
                    title: "Quick Actions",
                    items: [
                        { icon: <AddLarge size={16} className="text-foreground" />, label: "New project" },
                        { icon: <Filter size={16} className="text-foreground" />, label: "Filter projects" },
                    ],
                },
                {
                    title: "Active Projects",
                    items: [
                        {
                            icon: <FolderOpen size={16} className="text-foreground" />,
                            label: "Web Application",
                            hasDropdown: true,
                            children: [
                                { icon: <Task size={14} className="text-foreground" />, label: "Frontend development" },
                                { icon: <Task size={14} className="text-foreground" />, label: "API integration" },
                                { icon: <Task size={14} className="text-foreground" />, label: "Testing & QA" },
                            ],
                        },
                        {
                            icon: <FolderOpen size={16} className="text-foreground" />,
                            label: "Mobile App",
                            hasDropdown: true,
                            children: [
                                { icon: <Task size={14} className="text-foreground" />, label: "UI/UX design" },
                                { icon: <Task size={14} className="text-foreground" />, label: "Native development" },
                            ],
                        },
                    ],
                },
                {
                    title: "Other",
                    items: [
                        { icon: <CheckmarkOutline size={16} className="text-foreground" />, label: "Completed" },
                        { icon: <Archive size={16} className="text-foreground" />, label: "Archived" },
                    ],
                },
            ],
        },

        calendar: {
            title: "Calendar",
            sections: [
                {
                    title: "Views",
                    items: [
                        { icon: <View size={16} className="text-foreground" />, label: "Month view" },
                        { icon: <CalendarIcon size={16} className="text-foreground" />, label: "Week view" },
                        { icon: <Time size={16} className="text-foreground" />, label: "Day view" },
                    ],
                },
                {
                    title: "Events",
                    items: [
                        {
                            icon: <Time size={16} className="text-foreground" />,
                            label: "Today's events",
                            hasDropdown: true,
                            children: [
                                { icon: <UserMultiple size={14} className="text-foreground" />, label: "Team standup (9:00 AM)" },
                                { icon: <UserIcon size={14} className="text-foreground" />, label: "Client call (2:00 PM)" },
                                { icon: <UserMultiple size={14} className="text-foreground" />, label: "Project review (4:00 PM)" },
                            ],
                        },
                        { icon: <CalendarIcon size={16} className="text-foreground" />, label: "Upcoming events" },
                    ],
                },
                {
                    title: "Quick Actions",
                    items: [
                        { icon: <AddLarge size={16} className="text-foreground" />, label: "New event" },
                        { icon: <Share size={16} className="text-foreground" />, label: "Share calendar" },
                    ],
                },
            ],
        },

        teams: {
            title: "Teams",
            sections: [
                {
                    title: "My Teams",
                    items: [
                        {
                            icon: <Group size={16} className="text-foreground" />,
                            label: "Development Team",
                            hasDropdown: true,
                            children: [
                                { icon: <UserIcon size={14} className="text-foreground" />, label: "John Doe (Lead)" },
                                { icon: <UserIcon size={14} className="text-foreground" />, label: "Jane Smith" },
                                { icon: <UserIcon size={14} className="text-foreground" />, label: "Mike Johnson" },
                            ],
                        },
                        {
                            icon: <Group size={16} className="text-foreground" />,
                            label: "Design Team",
                            hasDropdown: true,
                            children: [
                                { icon: <UserIcon size={14} className="text-foreground" />, label: "Sarah Wilson" },
                                { icon: <UserIcon size={14} className="text-foreground" />, label: "Tom Brown" },
                            ],
                        },
                    ],
                },
                {
                    title: "Quick Actions",
                    items: [
                        { icon: <AddLarge size={16} className="text-foreground" />, label: "Invite member" },
                        { icon: <UserMultiple size={16} className="text-foreground" />, label: "Manage teams" },
                    ],
                },
            ],
        },

        analytics: {
            title: "Analytics",
            sections: [
                {
                    title: "Reports",
                    items: [
                        { icon: <Report size={16} className="text-foreground" />, label: "Performance report" },
                        { icon: <ChartBar size={16} className="text-foreground" />, label: "Task completion" },
                        { icon: <Analytics size={16} className="text-foreground" />, label: "Team productivity" },
                    ],
                },
                {
                    title: "Insights",
                    items: [
                        {
                            icon: <StarFilled size={16} className="text-foreground" />,
                            label: "Key metrics",
                            hasDropdown: true,
                            children: [
                                { icon: <CheckmarkOutline size={14} className="text-foreground" />, label: "Tasks completed: 24" },
                                { icon: <Time size={14} className="text-foreground" />, label: "Avg. completion time: 2.5d" },
                                { icon: <UserMultiple size={14} className="text-foreground" />, label: "Team efficiency: 87%" },
                            ],
                        },
                    ],
                },
            ],
        },

        files: {
            title: "Files",
            sections: [
                {
                    title: "Quick Actions",
                    items: [
                        { icon: <CloudUpload size={16} className="text-foreground" />, label: "Upload file" },
                        { icon: <AddLarge size={16} className="text-foreground" />, label: "New folder" },
                    ],
                },
                {
                    title: "Recent Files",
                    items: [
                        {
                            icon: <DocumentAdd size={16} className="text-foreground" />,
                            label: "Recent documents",
                            hasDropdown: true,
                            children: [
                                { icon: <DocumentAdd size={14} className="text-foreground" />, label: "Project proposal.pdf" },
                                { icon: <DocumentAdd size={14} className="text-foreground" />, label: "Meeting notes.docx" },
                                { icon: <DocumentAdd size={14} className="text-foreground" />, label: "Design specs.figma" },
                            ],
                        },
                        { icon: <Share size={16} className="text-foreground" />, label: "Shared with me" },
                    ],
                },
                {
                    title: "Organization",
                    items: [
                        { icon: <Folder size={16} className="text-foreground" />, label: "All folders" },
                        { icon: <Archive size={16} className="text-foreground" />, label: "Archived files" },
                    ],
                },
            ],
        },

        settings: {
            title: "Settings",
            sections: [
                {
                    title: "Account",
                    items: [
                        { icon: <UserIcon size={16} className="text-foreground" />, label: "Profile settings" },
                        { icon: <Security size={16} className="text-foreground" />, label: "Security" },
                        { icon: <Notification size={16} className="text-foreground" />, label: "Notifications" },
                    ],
                },
                {
                    title: "Workspace",
                    items: [
                        {
                            icon: <SettingsIcon size={16} className="text-foreground" />,
                            label: "Preferences",
                            hasDropdown: true,
                            children: [
                                { icon: <View size={14} className="text-foreground" />, label: "Theme settings" },
                                { icon: <Time size={14} className="text-foreground" />, label: "Time zone" },
                                { icon: <Notification size={14} className="text-foreground" />, label: "Default notifications" },
                            ],
                        },
                        { icon: <Integration size={16} className="text-foreground" />, label: "Integrations" },
                    ],
                },
            ],
        },
    }

    return contentMap[activeSection] || contentMap.tasks
}
