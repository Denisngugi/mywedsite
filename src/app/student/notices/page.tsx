"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const notices = [
  { title: "Midterm Examination Schedule", date: "2025-03-10", category: "Academic", body: "The midterm exams will be held from March 20-28. Please check the timetable for your specific dates and rooms." },
  { title: "Library Extended Hours", date: "2025-03-08", category: "General", body: "The library will remain open until 10 PM during the exam period starting March 15." },
  { title: "Course Registration Open", date: "2025-03-05", category: "Academic", body: "Registration for the Spring 2026 semester is now open. Deadline: April 15." },
  { title: "Campus Maintenance", date: "2025-03-01", category: "General", body: "The main building will be closed for maintenance on March 12-13. Classes will be held remotely." },
  { title: "Scholarship Applications", date: "2025-02-28", category: "Finance", body: "Applications for the Dean's Scholarship are now being accepted. Deadline: April 1." },
]

export default function NoticesPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Notices</h1>
        <p className="text-muted-foreground">Official announcements and updates from the institution.</p>
      </div>
      <div className="space-y-4">
        {notices.map((notice) => (
          <Card key={notice.title}>
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle className="text-lg">{notice.title}</CardTitle>
                  <p className="text-xs text-muted-foreground mt-1">{notice.date}</p>
                </div>
                <span className="text-xs px-2 py-1 rounded-full bg-primary/10 text-primary font-medium">{notice.category}</span>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">{notice.body}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}