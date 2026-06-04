"use client"

import { RoleGuard } from "@/components/role-guard"
import { DashboardLayout } from "@/components/dashboard-layout"

export default function LecturerLayout({ children }: { children: React.ReactNode }) {
  return (
    <RoleGuard allowedRoles={["lecturer"]}>
      <DashboardLayout role="lecturer">{children}</DashboardLayout>
    </RoleGuard>
  )
}