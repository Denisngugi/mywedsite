"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const students = [
  { name: "Alice Johnson", id: "STU001" },
  { name: "Bob Smith", id: "STU002" },
  { name: "Charlie Brown", id: "STU003" },
]

export default function RemarksPage() {
  const [selectedStudent, setSelectedStudent] = useState(students[0].id)
  const [remark, setRemark] = useState("")

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Student Remarks</h1>
        <p className="text-muted-foreground">Add remarks and feedback for your students.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader><CardTitle>Previous Remarks</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            <div className="border-b pb-3">
              <p className="text-sm font-medium">Alice Johnson</p>
              <p className="text-xs text-muted-foreground">Mar 5, 2025</p>
              <p className="text-sm mt-1">Great improvement in problem-solving skills. Keep it up!</p>
            </div>
            <div className="border-b pb-3">
              <p className="text-sm font-medium">Bob Smith</p>
              <p className="text-xs text-muted-foreground">Feb 28, 2025</p>
              <p className="text-sm mt-1">Needs to focus on calculus fundamentals. Recommended extra tutoring.</p>
            </div>
            <div className="pb-3">
              <p className="text-sm font-medium">Charlie Brown</p>
              <p className="text-xs text-muted-foreground">Feb 20, 2025</p>
              <p className="text-sm mt-1">Excellent participation in class discussions.</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle>Add New Remark</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Student</label>
              <select
                value={selectedStudent}
                onChange={(e) => setSelectedStudent(e.target.value)}
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
              >
                {students.map(s => <option key={s.id} value={s.id}>{s.name} ({s.id})</option>)}
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Remark</label>
              <textarea
                value={remark}
                onChange={(e) => setRemark(e.target.value)}
                placeholder="Write your feedback..."
                rows={5}
                className="flex w-full rounded-md border border-input bg-background px-3 py-2 text-sm resize-none"
              />
            </div>
            <div className="flex justify-end gap-3">
              <button className="rounded-md border px-4 py-2 text-sm hover:bg-accent">Clear</button>
              <button className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90">Submit Remark</button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}