"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const admins = [
  { name: "Carol Admin", email: "admin@techinstitute.edu", institution: "Tech Institute", role: "Admin", status: "Active", lastLogin: "Mar 10, 2025" },
  { name: "Mark Director", email: "mark@citycollege.edu", institution: "City College", role: "Admin", status: "Active", lastLogin: "Mar 9, 2025" },
  { name: "Sarah Principal", email: "sarah@riverside.edu", institution: "Riverside University", role: "Admin", status: "Active", lastLogin: "Mar 8, 2025" },
  { name: "John Manager", email: "john@greenfield.edu", institution: "Greenfield Academy", role: "Admin", status: "Inactive", lastLogin: "Feb 20, 2025" },
]

export default function AdminsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Admin Account Management</h1>
          <p className="text-muted-foreground">Manage institution administrators across the platform.</p>
        </div>
        <button className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90">+ Invite Admin</button>
      </div>

      <Card>
        <CardHeader><CardTitle>All Administrators</CardTitle></CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b text-left text-muted-foreground">
                  <th className="pb-3 font-medium">Name</th><th className="pb-3 font-medium">Email</th><th className="pb-3 font-medium">Institution</th><th className="pb-3 font-medium">Role</th><th className="pb-3 font-medium">Status</th><th className="pb-3 font-medium">Last Login</th><th className="pb-3 font-medium">Actions</th>
                </tr>
              </thead>
              <tbody>
                {admins.map((a) => (
                  <tr key={a.email} className="border-b last:border-0">
                    <td className="py-3 font-medium">{a.name}</td>
                    <td className="py-3">{a.email}</td>
                    <td className="py-3">{a.institution}</td>
                    <td className="py-3">{a.role}</td>
                    <td className="py-3">
                      <span className={`text-xs px-2 py-1 rounded-full ${a.status === "Active" ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}`}>{a.status}</span>
                    </td>
                    <td className="py-3 text-muted-foreground">{a.lastLogin}</td>
                    <td className="py-3">
                      <div className="flex gap-2">
                        <button className="text-xs text-primary hover:underline">Edit</button>
                        <button className="text-xs text-red-600 hover:underline">Suspend</button>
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