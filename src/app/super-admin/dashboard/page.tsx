"use client"

import { RoleGuard } from "@/components/role-guard"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default function SuperAdminDashboard() {
  const stats = [
    { label: "Institutions", value: "12", trend: "+2 this quarter" },
    { label: "Total Users", value: "18,450", trend: "Across all institutions" },
    { label: "Active Subscriptions", value: "11", trend: "1 trial" },
    { label: "MRR", value: "$48,200", trend: "+15% MoM" },
  ]

  return (
    <RoleGuard allowedRoles={["super_admin"]}>
      <DashboardLayout role="super_admin">
        <div className="space-y-6">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Super Admin Dashboard</h1>
            <p className="text-muted-foreground">Multi-institution oversight and platform management.</p>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {stats.map((stat) => (
              <Card key={stat.label}>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium">{stat.label}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{stat.value}</div>
                  <p className="text-xs text-muted-foreground">{stat.trend}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Institution Overview</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    { name: "Tech Institute", students: 2450, status: "Active" },
                    { name: "City College", students: 3800, status: "Active" },
                    { name: "Riverside University", students: 5200, status: "Active" },
                    { name: "Greenfield Academy", students: 1200, status: "Trial" },
                  ].map((inst) => (
                    <div key={inst.name} className="flex items-center justify-between border-b pb-2 last:border-0">
                      <div>
                        <p className="text-sm font-medium">{inst.name}</p>
                        <p className="text-xs text-muted-foreground">{inst.students.toLocaleString()} students</p>
                      </div>
                      <span className={`text-xs px-2 py-1 rounded-full ${
                        inst.status === "Active" 
                          ? "bg-green-100 text-green-800" 
                          : "bg-yellow-100 text-yellow-800"
                      }`}>
                        {inst.status}
                      </span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Platform Analytics</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    { metric: "Active Users Today", value: "3,420" },
                    { metric: "Results Published (Week)", value: "1,847" },
                    { metric: "AI Flags Raised", value: "23" },
                    { metric: "Avg Response Time", value: "120ms" },
                    { metric: "System Uptime", value: "99.97%" },
                  ].map((item) => (
                    <div key={item.metric} className="flex items-center justify-between border-b pb-2 last:border-0">
                      <span className="text-sm">{item.metric}</span>
                      <span className="text-sm font-medium">{item.value}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </DashboardLayout>
    </RoleGuard>
  )
}