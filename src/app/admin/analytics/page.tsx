"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const metrics = [
  { title: "Enrollment Trend", value: "+5.2%", desc: "vs last semester", color: "text-green-600" },
  { title: "Avg Class Size", value: "32", desc: "students per class", color: "text-blue-600" },
  { title: "Pass Rate", value: "87%", desc: "across all courses", color: "text-green-600" },
  { title: "Retention Rate", value: "93%", desc: "year-over-year", color: "text-blue-600" },
  { title: "Lecturer:Student", value: "1:26", desc: "ratio", color: "text-purple-600" },
  { title: "Revenue/Student", value: "$3,420", desc: "average per year", color: "text-primary" },
]

const semesterTrend = [
  { semester: "Fall 2023", enrollment: 1120, passRate: 85, revenue: "$1.2M" },
  { semester: "Spring 2024", enrollment: 1150, passRate: 86, revenue: "$1.3M" },
  { semester: "Fall 2024", enrollment: 1210, passRate: 87, revenue: "$1.4M" },
  { semester: "Spring 2025", enrollment: 1247, passRate: 87, revenue: "$1.5M" },
]

export default function AnalyticsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Analytics Dashboard</h1>
        <p className="text-muted-foreground">Institution-wide metrics and trends.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {metrics.map((m) => (
          <Card key={m.title}>
            <CardHeader className="pb-2"><CardTitle className="text-sm font-medium">{m.title}</CardTitle></CardHeader>
            <CardContent>
              <p className={`text-3xl font-bold ${m.color}`}>{m.value}</p>
              <p className="text-xs text-muted-foreground mt-1">{m.desc}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader><CardTitle>Semester Trends</CardTitle></CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b text-left text-muted-foreground">
                  <th className="pb-3 font-medium">Semester</th><th className="pb-3 font-medium">Enrollment</th><th className="pb-3 font-medium">Pass Rate</th><th className="pb-3 font-medium">Revenue</th>
                </tr>
              </thead>
              <tbody>
                {semesterTrend.map((s) => (
                  <tr key={s.semester} className="border-b last:border-0">
                    <td className="py-3 font-medium">{s.semester}</td>
                    <td className="py-3">{s.enrollment}</td>
                    <td className="py-3">{s.passRate}%</td>
                    <td className="py-3">{s.revenue}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}