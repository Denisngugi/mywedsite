"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const results = [
  { course: "Mathematics 101", code: "MATH101", credit: 4, score: 87, grade: "A", semester: "Fall 2025" },
  { course: "Physics 201", code: "PHYS201", credit: 3, score: 78, grade: "B+", semester: "Fall 2025" },
  { course: "Computer Science 301", code: "CS301", credit: 4, score: 92, grade: "A", semester: "Fall 2025" },
  { course: "Calculus II", code: "MATH201", credit: 3, score: 81, grade: "B+", semester: "Fall 2025" },
  { course: "English Composition", code: "ENG101", credit: 2, score: 74, grade: "B", semester: "Fall 2025" },
]

function getGradeColor(grade: string) {
  if (grade.startsWith("A")) return "text-green-600"
  if (grade.startsWith("B")) return "text-blue-600"
  if (grade.startsWith("C")) return "text-yellow-600"
  return "text-red-600"
}

export default function ResultsPage() {
  const gpa = (results.reduce((acc, r) => acc + r.score, 0) / results.length).toFixed(2)

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Results & Grades</h1>
          <p className="text-muted-foreground">Your academic performance overview.</p>
        </div>
        <Card className="px-4 py-2">
          <p className="text-sm text-muted-foreground">Current GPA</p>
          <p className="text-2xl font-bold text-primary">{gpa}</p>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Fall 2025 Semester</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b text-left text-muted-foreground">
                  <th className="pb-3 font-medium">Course</th>
                  <th className="pb-3 font-medium">Code</th>
                  <th className="pb-3 font-medium">Credits</th>
                  <th className="pb-3 font-medium">Score</th>
                  <th className="pb-3 font-medium">Grade</th>
                </tr>
              </thead>
              <tbody>
                {results.map((r) => (
                  <tr key={r.code} className="border-b last:border-0">
                    <td className="py-3">{r.course}</td>
                    <td className="py-3 text-muted-foreground">{r.code}</td>
                    <td className="py-3">{r.credit}</td>
                    <td className="py-3">{r.score}</td>
                    <td className={`py-3 font-semibold ${getGradeColor(r.grade)}`}>{r.grade}</td>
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