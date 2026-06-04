"use client"

import { Sidebar } from "@/components/sidebar"
import type { UserRole } from "@/lib/utils"

export function DashboardLayout({
  children,
  role,
}: {
  children: React.ReactNode
  role: UserRole
}) {
  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar role={role} />
      <main className="flex-1 overflow-y-auto bg-muted/20">
        <div className="container mx-auto p-6">{children}</div>
      </main>
    </div>
  )
}