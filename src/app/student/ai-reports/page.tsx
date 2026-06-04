"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const reports = [
  { title: "Performance Summary", date: "Mar 2025", description: "Overall GPA trend and course-wise breakdown with comparative analysis." },
  { title: "At-Risk Alert Report", date: "Mar 2025", description: "AI analysis flags a 15% drop in Calculus II engagement. Consider tutoring." },
  { title: "Attendance Impact Analysis", date: "Feb 2025", description: "Correlation between attendance rate and academic performance across courses." },
  { title: "Semester Forecast", date: "Feb 2025", description: "Projected end-of-semester GPA based on current performance trajectory." },
  { title: "Learning Pattern Insights", date: "Jan 2025", description: "Identified optimal study times and subject combinations for peak performance." },
]

export default function AIReportsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">AI Reports</h1>
          <p className="text-muted-foreground">AI-powered insights and performance analytics.</p>
        </div>
        <span className="text-xs px-2 py-1 rounded-full bg-purple-100 text-purple-800 font-medium">Powered by AI</span>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {reports.map((report) => (
          <Card key={report.title} className="hover:shadow-md transition-shadow cursor-pointer">
            <CardHeader className="pb-2">
              <div className="flex items-start justify-between">
                <CardTitle className="text-base">{report.title}</CardTitle>
                <span className="text-xs text-muted-foreground">{report.date}</span>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">{report.description}</p>
              <button className="mt-3 text-xs text-primary hover:underline">View Full Report →</button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}