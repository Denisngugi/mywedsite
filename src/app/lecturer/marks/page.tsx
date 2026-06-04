"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const courses = [
  { name: "Mathematics 101", code: "MATH101", students: 38 },
  { name: "Physics 201", code: "PHYS201", students: 42 },
  { name: "Calculus II", code: "MATH201", students: 27 },
]

export default function MarksPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Marks Upload</h1>
        <p className="text-muted-foreground">Upload and manage student marks for your courses.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {courses.map((course) => (
          <Card key={course.code} className="hover:shadow-md transition-shadow">
            <CardHeader>
              <CardTitle className="text-base">{course.name}</CardTitle>
              <p className="text-xs text-muted-foreground">{course.code} · {course.students} students</p>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex gap-2">
                <button className="flex-1 rounded-md bg-primary px-3 py-2 text-xs font-medium text-primary-foreground hover:bg-primary/90">Upload Marks</button>
                <button className="flex-1 rounded-md border px-3 py-2 text-xs font-medium hover:bg-accent">Download Template</button>
              </div>
              <div className="border rounded-md p-3">
                <p className="text-xs text-muted-foreground">Last uploaded: Mar 10, 2025</p>
                <p className="text-xs text-muted-foreground">Status: <span className="text-green-600 font-medium">Verified</span></p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader><CardTitle>Bulk Upload</CardTitle></CardHeader>
        <CardContent>
          <div className="border-2 border-dashed rounded-lg p-8 text-center hover:border-primary/50 transition-colors cursor-pointer">
            <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mx-auto mb-3 text-muted-foreground"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>
            <p className="text-sm font-medium">Drag & drop CSV/Excel file here</p>
            <p className="text-xs text-muted-foreground mt-1">or click to browse</p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}