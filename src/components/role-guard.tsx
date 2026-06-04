"use client"

import { useAuth } from "@/lib/auth-context"
import { useRouter } from "next/navigation"
import { useEffect } from "react"
import type { UserRole } from "@/lib/utils"

export function RoleGuard({
  children,
  allowedRoles,
}: {
  children: React.ReactNode
  allowedRoles: UserRole[]
}) {
  const { user, isAuthenticated, hasRole } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/login")
      return
    }
    if (!hasRole(allowedRoles)) {
      router.push("/login")
    }
  }, [isAuthenticated, hasRole, allowedRoles, router])

  if (!isAuthenticated || !user || !hasRole(allowedRoles)) {
    return null
  }

  return <>{children}</>
}