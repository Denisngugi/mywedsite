"use client"

import { RoleGuard } from "@/components/role-guard"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default function LecturerDashboard() {
  const stats = [
    { label: "My Courses", value: "4", trend: "This semester" },
    { label: "Total Students", value: "142", trend: "Across courses" },
    { label: "Pending Results", value: "2", trend: "To upload" },
    { label: "Classes Today", value: "3", trend: "Remaining: 1" },
  ]

  return (
    <RoleGuard allowedRoles={["lecturer"]}>
      <DashboardLayout role="lecturer">
        <div className="space-y-6">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Lecturer Dashboard</h1>
            <p className="text-muted-foreground">Manage your courses, students, and grading.</p>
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
                <CardTitle>My Courses</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    { name: "Mathematics 101", students: 38, schedule: "Mon/Wed 9AM" },
                    { name: "Physics 201", students: 42, schedule: "Tue/Thu 10AM" },
                    { name: "Computer Science 301", students: 35, schedule: "Mon/Wed 2PM" },
                    { name: "Calculus II", students: 27, schedule: "Fri 9AM-12PM" },
                  ].map((course) => (
                    <div key={course.name} className="flex items-center justify-between border-b pb-2 last:border-0">
                      <div>
                        <p className="text-sm font-medium">{course.name}</p>
                        <p className="text-xs text-muted-foreground">{course.schedule}</p>
                      </div>
                      <span className="text-sm text-muted-foreground">{course.students} students</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Recent Activity</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    { action: "Attendance recorded", detail: "Math 101 - 35/38 present", time: "2h ago" },
                    { action: "Results uploaded", detail: "Physics 201 - Midterm", time: "1d ago" },
                    { action: "Timetable updated", detail: "CS 301 - Lab rescheduled", time: "2d ago" },
                  ].map((item) => (
                    <div key={item.action} className="border-b pb-2 last:border-0">
                      <p className="text-sm font-medium">{item.action}</p>
                      <p className="text-xs text-muted-foreground">{item.detail}</p>
                      <p className="text-xs text-muted-foreground">{item.time}</p>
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