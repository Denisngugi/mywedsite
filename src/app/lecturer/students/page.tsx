"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const courses = [
  {
    name: "Mathematics 101",
    code: "MATH101",
    students: [
      { name: "Alice Johnson", id: "STU001", email: "alice@uni.edu", attendance: 95, grade: "A" },
      { name: "Bob Smith", id: "STU002", email: "bob@uni.edu", attendance: 88, grade: "B+" },
      { name: "Charlie Brown", id: "STU003", email: "charlie@uni.edu", attendance: 72, grade: "B" },
      { name: "Diana Prince", id: "STU004", email: "diana@uni.edu", attendance: 91, grade: "A-" },
      { name: "Eve Davis", id: "STU005", email: "eve@uni.edu", attendance: 65, grade: "C+" },
    ],
  },
]

export default function StudentsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">My Students</h1>
        <p className="text-muted-foreground">View and manage students enrolled in your courses.</p>
      </div>
      {courses.map((course) => (
        <Card key={course.code}>
          <CardHeader>
            <CardTitle className="text-lg">{course.name} <span className="text-sm font-normal text-muted-foreground">({course.code})</span></CardTitle>
            <p className="text-xs text-muted-foreground">{course.students.length} students enrolled</p>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b text-left text-muted-foreground">
                    <th className="pb-3 font-medium">Name</th><th className="pb-3 font-medium">ID</th><th className="pb-3 font-medium">Email</th><th className="pb-3 font-medium">Attendance</th><th className="pb-3 font-medium">Grade</th>
                  </tr>
                </thead>
                <tbody>
                  {course.students.map((s) => (
                    <tr key={s.id} className="border-b last:border-0">
                      <td className="py-3 font-medium">{s.name}</td>
                      <td className="py-3 text-muted-foreground">{s.id}</td>
                      <td className="py-3">{s.email}</td>
                      <td className="py-3">
                        <span className={s.attendance >= 75 ? "text-green-600" : "text-red-600"}>{s.attendance}%</span>
                      </td>
                      <td className="py-3 font-medium">{s.grade}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}