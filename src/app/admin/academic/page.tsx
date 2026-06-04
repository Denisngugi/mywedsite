"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const pendingResults = [
  { course: "Mathematics 101", lecturer: "Dr. Smith", uploaded: "Mar 10, 2025", students: 38, status: "Pending Review" },
  { course: "Physics 201", lecturer: "Prof. Johnson", uploaded: "Mar 8, 2025", students: 42, status: "Pending Review" },
  { course: "Computer Science 301", lecturer: "Dr. Williams", uploaded: "Mar 5, 2025", students: 35, status: "Approved" },
  { course: "Calculus II", lecturer: "Dr. Smith", uploaded: "Mar 1, 2025", students: 27, status: "Pending Review" },
]

const marksOversight = [
  { student: "Alice Johnson", course: "Mathematics 101", assignment: "Midterm", score: 87, flag: "None" },
  { student: "Bob Smith", course: "Physics 201", assignment: "Lab Report", score: 42, flag: "Low Score" },
  { student: "Charlie Brown", course: "Mathematics 101", assignment: "Midterm", score: 95, flag: "None" },
  { student: "Diana Prince", course: "Computer Science 301", assignment: "Project", score: 98, flag: "None" },
  { student: "Eve Davis", course: "Calculus II", assignment: "Quiz 3", score: 0, flag: "Missing Submission" },
]

export default function AcademicPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Academic Oversight</h1>
        <p className="text-muted-foreground">Review marks, approve results, and monitor academic activity.</p>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Pending Results Approval</CardTitle>
            <span className="text-xs bg-yellow-100 text-yellow-800 px-2 py-1 rounded-full">3 pending review</span>
          </div>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b text-left text-muted-foreground">
                  <th className="pb-3 font-medium">Course</th><th className="pb-3 font-medium">Lecturer</th><th className="pb-3 font-medium">Uploaded</th><th className="pb-3 font-medium">Students</th><th className="pb-3 font-medium">Status</th><th className="pb-3 font-medium">Action</th>
                </tr>
              </thead>
              <tbody>
                {pendingResults.map((r) => (
                  <tr key={r.course} className="border-b last:border-0">
                    <td className="py-3 font-medium">{r.course}</td>
                    <td className="py-3">{r.lecturer}</td>
                    <td className="py-3">{r.uploaded}</td>
                    <td className="py-3">{r.students}</td>
                    <td className="py-3">
                      <span className={`text-xs px-2 py-1 rounded-full ${
                        r.status === "Approved" ? "bg-green-100 text-green-800" : "bg-yellow-100 text-yellow-800"
                      }`}>{r.status}</span>
                    </td>
                    <td className="py-3">
                      {r.status === "Pending Review" ? (
                        <div className="flex gap-2">
                          <button className="rounded-md bg-green-600 px-3 py-1 text-xs text-white hover:bg-green-700">Approve</button>
                          <button className="rounded-md border px-3 py-1 text-xs hover:bg-accent">Review</button>
                        </div>
                      ) : (
                        <span className="text-xs text-muted-foreground">—</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader><CardTitle>Marks Overview</CardTitle></CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b text-left text-muted-foreground">
                  <th className="pb-3 font-medium">Student</th><th className="pb-3 font-medium">Course</th><th className="pb-3 font-medium">Assessment</th><th className="pb-3 font-medium">Score</th><th className="pb-3 font-medium">Flag</th>
                </tr>
              </thead>
              <tbody>
                {marksOversight.map((m, i) => (
                  <tr key={i} className="border-b last:border-0">
                    <td className="py-3">{m.student}</td>
                    <td className="py-3">{m.course}</td>
                    <td className="py-3">{m.assignment}</td>
                    <td className="py-3">{m.score}</td>
                    <td className="py-3">
                      {m.flag !== "None" ? (
                        <span className="text-xs px-2 py-1 rounded-full bg-red-100 text-red-800">{m.flag}</span>
                      ) : (
                        <span className="text-xs text-muted-foreground">—</span>
                      )}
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