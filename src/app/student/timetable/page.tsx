"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const schedule = [
  { day: "Monday", classes: [{ time: "09:00 - 10:30", course: "Mathematics 101", lecturer: "Dr. Smith", room: "Hall A" }, { time: "11:00 - 12:30", course: "Physics 201", lecturer: "Prof. Johnson", room: "Lab 3" }] },
  { day: "Tuesday", classes: [{ time: "09:00 - 10:30", course: "Computer Science 301", lecturer: "Dr. Williams", room: "CS Lab" }, { time: "14:00 - 15:30", course: "Calculus II", lecturer: "Dr. Smith", room: "Hall B" }] },
  { day: "Wednesday", classes: [{ time: "09:00 - 10:30", course: "Mathematics 101", lecturer: "Dr. Smith", room: "Hall A" }, { time: "11:00 - 12:30", course: "Physics 201", lecturer: "Prof. Johnson", room: "Lab 3" }] },
  { day: "Thursday", classes: [{ time: "09:00 - 10:30", course: "Computer Science 301", lecturer: "Dr. Williams", room: "CS Lab" }] },
  { day: "Friday", classes: [{ time: "09:00 - 12:00", course: "Calculus II", lecturer: "Dr. Smith", room: "Hall B" }] },
]

export default function TimetablePage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Timetable</h1>
        <p className="text-muted-foreground">Your class schedule for this semester.</p>
      </div>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        {schedule.map((day) => (
          <Card key={day.day}>
            <CardHeader className="bg-muted/50 pb-3">
              <CardTitle className="text-sm font-semibold">{day.day}</CardTitle>
            </CardHeader>
            <CardContent className="pt-4 space-y-3">
              {day.classes.length === 0 ? (
                <p className="text-xs text-muted-foreground">No classes</p>
              ) : (
                day.classes.map((cls, i) => (
                  <div key={i} className="border-l-2 border-primary pl-3 space-y-1">
                    <p className="text-xs font-medium text-primary">{cls.time}</p>
                    <p className="text-sm font-medium">{cls.course}</p>
                    <p className="text-xs text-muted-foreground">{cls.lecturer} · {cls.room}</p>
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