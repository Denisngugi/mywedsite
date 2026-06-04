"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const semesters = [
  { name: "Fall 2025", gpa: "3.6", credits: 16, status: "Current" },
  { name: "Spring 2025", gpa: "3.4", credits: 15, status: "Completed" },
  { name: "Fall 2024", gpa: "3.2", credits: 14, status: "Completed" },
  { name: "Spring 2024", gpa: "3.5", credits: 16, status: "Completed" },
]

export default function TranscriptsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Transcripts</h1>
          <p className="text-muted-foreground">View and download your academic transcripts.</p>
        </div>
        <button className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground shadow hover:bg-primary/90">
          Download Full Transcript
        </button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Semester History</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b text-left text-muted-foreground">
                  <th className="pb-3 font-medium">Semester</th>
                  <th className="pb-3 font-medium">GPA</th>
                  <th className="pb-3 font-medium">Credits</th>
                  <th className="pb-3 font-medium">Status</th>
                  <th className="pb-3 font-medium">Action</th>
                </tr>
              </thead>
              <tbody>
                {semesters.map((s) => (
                  <tr key={s.name} className="border-b last:border-0">
                    <td className="py-3 font-medium">{s.name}</td>
                    <td className="py-3">{s.gpa}</td>
                    <td className="py-3">{s.credits}</td>
                    <td className="py-3">
                      <span className={`text-xs px-2 py-1 rounded-full ${s.status === "Current" ? "bg-blue-100 text-blue-800" : "bg-green-100 text-green-800"}`}>
                        {s.status}
                      </span>
                    </td>
                    <td className="py-3">
                      <button className="text-primary text-xs hover:underline">Download PDF</button>
                    </td>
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