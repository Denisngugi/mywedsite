"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const courses = ["Mathematics 101", "Physics 201", "Computer Science 301", "Calculus II"]

const studentList = [
  { name: "Alice Johnson", id: "STU001", course: "Mathematics 101" },
  { name: "Bob Smith", id: "STU002", course: "Mathematics 101" },
  { name: "Charlie Brown", id: "STU003", course: "Mathematics 101" },
  { name: "Diana Prince", id: "STU004", course: "Mathematics 101" },
  { name: "Eve Davis", id: "STU005", course: "Mathematics 101" },
]

export default function AttendancePage() {
  const [selectedCourse, setSelectedCourse] = useState(courses[0])
  const [attendance, setAttendance] = useState<Record<string, boolean>>({})

  const toggleAttendance = (id: string) => {
    setAttendance(prev => ({ ...prev, [id]: !prev[id] }))
  }

  const markAllPresent = () => {
    const all: Record<string, boolean> = {}
    studentList.forEach(s => { all[s.id] = true })
    setAttendance(all)
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Attendance</h1>
        <p className="text-muted-foreground">Take attendance for your classes.</p>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Mark Attendance</CardTitle>
            <div className="flex items-center gap-3">
              <select
                value={selectedCourse}
                onChange={(e) => setSelectedCourse(e.target.value)}
                className="flex h-9 rounded-md border border-input bg-background px-3 py-1 text-sm"
              >
                {courses.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
              <button onClick={markAllPresent} className="rounded-md bg-secondary px-3 py-1.5 text-sm font-medium hover:bg-secondary/80">Mark All Present</button>
            </div>
          </div>
          <p className="text-xs text-muted-foreground">Date: {new Date().toLocaleDateString()}</p>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b text-left text-muted-foreground">
                  <th className="pb-3 font-medium w-12">#</th>
                  <th className="pb-3 font-medium">Student</th>
                  <th className="pb-3 font-medium">ID</th>
                  <th className="pb-3 font-medium text-center">Present</th>
                </tr>
              </thead>
              <tbody>
                {studentList.map((s, i) => (
                  <tr key={s.id} className="border-b last:border-0">
                    <td className="py-3">{i + 1}</td>
                    <td className="py-3">{s.name}</td>
                    <td className="py-3 text-muted-foreground">{s.id}</td>
                    <td className="py-3 text-center">
                      <button
                        onClick={() => toggleAttendance(s.id)}
                        className={`w-8 h-8 rounded-md border transition-colors ${
                          attendance[s.id] ? "bg-green-500 border-green-500 text-white" : "bg-background hover:bg-accent"
                        }`}
                      >
                        {attendance[s.id] ? "✓" : ""}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-4 flex justify-end gap-3">
            <button className="rounded-md border px-4 py-2 text-sm hover:bg-accent">Cancel</button>
            <button className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90">Save Attendance</button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}