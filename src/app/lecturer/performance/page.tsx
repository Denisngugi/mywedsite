"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const courses = [
  { name: "Mathematics 101", code: "MATH101", avgScore: 82, avgAttendance: 88, passRate: 94, topStudent: "Alice Johnson" },
  { name: "Physics 201", code: "PHYS201", avgScore: 76, avgAttendance: 85, passRate: 89, topStudent: "Diana Prince" },
  { name: "Calculus II", code: "MATH201", avgScore: 79, avgAttendance: 80, passRate: 91, topStudent: "Eve Davis" },
]

export default function PerformancePage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Class Performance</h1>
        <p className="text-muted-foreground">Summary of student performance across your courses.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {courses.map((course) => (
          <Card key={course.code}>
            <CardHeader>
              <CardTitle className="text-base">{course.name}</CardTitle>
              <p className="text-xs text-muted-foreground">{course.code}</p>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-md bg-muted/50 p-3 text-center">
                  <p className="text-2xl font-bold text-primary">{course.avgScore}%</p>
                  <p className="text-xs text-muted-foreground">Avg Score</p>
                </div>
                <div className="rounded-md bg-muted/50 p-3 text-center">
                  <p className="text-2xl font-bold text-green-600">{course.avgAttendance}%</p>
                  <p className="text-xs text-muted-foreground">Avg Attendance</p>
                </div>
                <div className="rounded-md bg-muted/50 p-3 text-center">
                  <p className="text-2xl font-bold text-blue-600">{course.passRate}%</p>
                  <p className="text-xs text-muted-foreground">Pass Rate</p>
                </div>
                <div className="rounded-md bg-muted/50 p-3 text-center">
                  <p className="text-sm font-medium truncate">{course.topStudent}</p>
                  <p className="text-xs text-muted-foreground">Top Performer</p>
                </div>
              </div>
              <div className="border-t pt-3">
                <p className="text-xs text-muted-foreground">Grade Distribution</p>
                <div className="mt-2 flex h-2 rounded-full overflow-hidden">
                  <div className="bg-green-500" style={{ width: "30%" }} />
                  <div className="bg-blue-500" style={{ width: "35%" }} />
                  <div className="bg-yellow-500" style={{ width: "20%" }} />
                  <div className="bg-red-500" style={{ width: "15%" }} />
                </div>
                <div className="mt-1 flex justify-between text-[10px] text-muted-foreground">
                  <span>A (30%)</span><span>B (35%)</span><span>C (20%)</span><span>D/F (15%)</span>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}