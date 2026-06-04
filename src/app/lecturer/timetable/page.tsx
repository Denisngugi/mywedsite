"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const schedule = [
  { day: "Monday", classes: [{ time: "09:00 - 10:30", course: "Mathematics 101", room: "Hall A", students: 38 }, { time: "14:00 - 15:30", course: "Calculus II", room: "Hall B", students: 27 }] },
  { day: "Tuesday", classes: [{ time: "14:00 - 15:30", course: "Physics 201", room: "Lab 3", students: 42 }] },
  { day: "Wednesday", classes: [{ time: "09:00 - 10:30", course: "Mathematics 101", room: "Hall A", students: 38 }] },
  { day: "Thursday", classes: [] },
  { day: "Friday", classes: [{ time: "09:00 - 12:00", course: "Calculus II", room: "Hall B", students: 27 }] },
]

export default function TimetablePage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Timetable</h1>
        <p className="text-muted-foreground">Your teaching schedule for this semester.</p>
      </div>
      <div className="grid gap-4 md:grid-cols-3 lg:grid-cols-5">
        {schedule.map((d) => (
          <Card key={d.day}>
            <CardHeader className="bg-muted/50 pb-3"><CardTitle className="text-sm font-semibold">{d.day}</CardTitle></CardHeader>
            <CardContent className="pt-4 space-y-3">
              {d.classes.length === 0 ? (
                <p className="text-xs text-muted-foreground">No classes</p>
              ) : (
                d.classes.map((c, i) => (
                  <div key={i} className="border-l-2 border-primary pl-3 space-y-1">
                    <p className="text-xs font-medium text-primary">{c.time}</p>
                    <p className="text-sm font-medium">{c.course}</p>
                    <p className="text-xs text-muted-foreground">{c.room} · {c.students} students</p>
                  </div>
                ))
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}