"use client"

import { RoleGuard } from "@/components/role-guard"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default function StudentDashboard() {
  const stats = [
    { label: "Attendance", value: "92%", trend: "+2%" },
    { label: "Upcoming Classes", value: "4", trend: "Today" },
    { label: "Pending Fees", value: "$0", trend: "Clear" },
    { label: "Results", value: "8/10", trend: "Above Avg" },
  ]

  return (
    <RoleGuard allowedRoles={["student"]}>
      <DashboardLayout role="student">
        <div className="space-y-6">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Student Dashboard</h1>
            <p className="text-muted-foreground">Welcome back! Here&apos;s your academic overview.</p>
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
                <CardTitle>Recent Attendance</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {["Mathematics 101", "Physics 201", "Computer Science 301"].map((course) => (
                    <div key={course} className="flex items-center justify-between">
                      <span className="text-sm">{course}</span>
                      <span className="text-sm font-medium text-green-600">Present</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Upcoming Events</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    { title: "Math Midterm", date: "Mar 15" },
                    { title: "Project Submission", date: "Mar 20" },
                    { title: "Sports Day", date: "Mar 25" },
                  ].map((event) => (
                    <div key={event.title} className="flex items-center justify-between">
                      <span className="text-sm">{event.title}</span>
                      <span className="text-sm text-muted-foreground">{event.date}</span>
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