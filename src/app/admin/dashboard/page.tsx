"use client"

import { RoleGuard } from "@/components/role-guard"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default function AdminDashboard() {
  const stats = [
    { label: "Total Students", value: "1,247", trend: "+12 this month" },
    { label: "Active Lecturers", value: "48", trend: "Full-time" },
    { label: "Pending Approvals", value: "7", trend: "Results awaiting" },
    { label: "Revenue Collected", value: "$142K", trend: "This semester" },
  ]

  return (
    <RoleGuard allowedRoles={["admin"]}>
      <DashboardLayout role="admin">
        <div className="space-y-6">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Admin Dashboard</h1>
            <p className="text-muted-foreground">Institution-wide overview and management.</p>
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

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle>Pending Approvals</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    { type: "Results", from: "Dr. Smith - Math 101", status: "Awaiting Review" },
                    { type: "Results", from: "Prof. Johnson - Physics 201", status: "Awaiting Review" },
                    { type: "Attendance", from: "Dr. Williams - CS 301", status: "Needs Verification" },
                    { type: "Enrollment", from: "New Student - Jane Doe", status: "Pending Documents" },
                  ].map((item) => (
                    <div key={item.from} className="flex items-center justify-between border-b pb-2 last:border-0">
                      <div>
                        <p className="text-sm font-medium">{item.type}</p>
                        <p className="text-xs text-muted-foreground">{item.from}</p>
                      </div>
                      <span className="text-xs bg-yellow-100 text-yellow-800 px-2 py-1 rounded-full">
                        {item.status}
                      </span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {["Review Results", "Add Lecturer", "Generate Report", "Send Notification"].map((action) => (
                  <button
                    key={action}
                    className="w-full text-left text-sm px-3 py-2 rounded-md border hover:bg-accent transition-colors"
                  >
                    {action}
                  </button>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>
      </DashboardLayout>
    </RoleGuard>
  )
}