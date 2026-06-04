"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const attendanceData = [
  { course: "Mathematics 101", total: 20, present: 18, percentage: 90 },
  { course: "Physics 201", total: 18, present: 16, percentage: 89 },
  { course: "Computer Science 301", total: 22, present: 21, percentage: 95 },
  { course: "Calculus II", total: 15, present: 12, percentage: 80 },
  { course: "English Composition", total: 10, present: 9, percentage: 90 },
]

export default function AttendancePage() {
  const overall = Math.round(attendanceData.reduce((acc, c) => acc + c.present, 0) / attendanceData.reduce((acc, c) => acc + c.total, 0) * 100)

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Attendance</h1>
        <p className="text-muted-foreground">Your attendance records across all courses.</p>
      </div>

      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm">Overall Attendance</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-4">
            <div className="flex h-20 w-20 items-center justify-center rounded-full border-4 border-primary text-2xl font-bold text-primary">
              {overall}%
            </div>
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">Minimum required: 75%</p>
              <p className={`text-sm font-medium ${overall >= 75 ? "text-green-600" : "text-red-600"}`}>
                {overall >= 75 ? "✓ Above minimum threshold" : "✗ Below minimum threshold"}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-4 md:grid-cols-2">
        {attendanceData.map((course) => (
          <Card key={course.course}>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm">{course.course}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Present</span>
                  <span className="font-medium">{course.present}/{course.total}</span>
                </div>
                <div className="h-2 rounded-full bg-muted overflow-hidden">
                  <div className="h-full rounded-full bg-primary transition-all" style={{ width: `${course.percentage}%` }} />
                </div>
                <p className="text-right text-sm font-medium">{course.percentage}%</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}