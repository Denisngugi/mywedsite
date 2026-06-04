"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const students = [
  { name: "Alice Johnson", id: "STU001", email: "alice@uni.edu", course: "Computer Science", year: "2nd", status: "Active" },
  { name: "Bob Smith", id: "STU002", email: "bob@uni.edu", course: "Mathematics", year: "3rd", status: "Active" },
  { name: "Charlie Brown", id: "STU003", email: "charlie@uni.edu", course: "Physics", year: "1st", status: "Active" },
  { name: "Diana Prince", id: "STU004", email: "diana@uni.edu", course: "Computer Science", year: "2nd", status: "Active" },
  { name: "Eve Davis", id: "STU005", email: "eve@uni.edu", course: "Mathematics", year: "1st", status: "Inactive" },
  { name: "Frank Miller", id: "STU006", email: "frank@uni.edu", course: "Physics", year: "3rd", status: "Active" },
  { name: "Grace Lee", id: "STU007", email: "grace@uni.edu", course: "Computer Science", year: "4th", status: "Active" },
]

export default function StudentsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Student Management</h1>
          <p className="text-muted-foreground">Manage all students across the institution.</p>
        </div>
        <button className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90">+ Add Student</button>
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        <Card><CardHeader className="pb-2"><CardTitle className="text-sm">Total</CardTitle></CardHeader><CardContent><p className="text-2xl font-bold">1,247</p></CardContent></Card>
        <Card><CardHeader className="pb-2"><CardTitle className="text-sm">Active</CardTitle></CardHeader><CardContent><p className="text-2xl font-bold text-green-600">1,198</p></CardContent></Card>
        <Card><CardHeader className="pb-2"><CardTitle className="text-sm">Inactive</CardTitle></CardHeader><CardContent><p className="text-2xl font-bold text-red-600">49</p></CardContent></Card>
        <Card><CardHeader className="pb-2"><CardTitle className="text-sm">New (This Month)</CardTitle></CardHeader><CardContent><p className="text-2xl font-bold text-blue-600">+12</p></CardContent></Card>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>All Students</CardTitle>
            <input placeholder="Search students..." className="flex h-9 w-64 rounded-md border border-input bg-background px-3 py-1 text-sm" />
          </div>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b text-left text-muted-foreground">
                  <th className="pb-3 font-medium">Name</th><th className="pb-3 font-medium">ID</th><th className="pb-3 font-medium">Email</th><th className="pb-3 font-medium">Course</th><th className="pb-3 font-medium">Year</th><th className="pb-3 font-medium">Status</th><th className="pb-3 font-medium">Actions</th>
                </tr>
              </thead>
              <tbody>
                {students.map((s) => (
                  <tr key={s.id} className="border-b last:border-0 hover:bg-muted/30">
                    <td className="py-3 font-medium">{s.name}</td>
                    <td className="py-3 text-muted-foreground">{s.id}</td>
                    <td className="py-3">{s.email}</td>
                    <td className="py-3">{s.course}</td>
                    <td className="py-3">{s.year}</td>
                    <td className="py-3">
                      <span className={`text-xs px-2 py-1 rounded-full ${s.status === "Active" ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}`}>{s.status}</span>
                    </td>
                    <td className="py-3">
                      <div className="flex gap-2">
                        <button className="text-xs text-primary hover:underline">Edit</button>
                        <button className="text-xs text-red-600 hover:underline">Delete</button>
                      </div>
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