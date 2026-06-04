"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const logs = [
  { user: "Carol Admin", action: "Approved results for Math 101", ip: "192.168.1.10", timestamp: "Mar 10, 2025 14:32", severity: "Info" },
  { user: "Mark Director", action: "Modified student record - STU003", ip: "192.168.1.15", timestamp: "Mar 10, 2025 12:15", severity: "Warning" },
  { user: "System", action: "Failed login attempt - admin@unauth.com", ip: "10.0.0.45", timestamp: "Mar 10, 2025 11:50", severity: "Critical" },
  { user: "John Manager", action: "Exported financial report", ip: "192.168.1.20", timestamp: "Mar 9, 2025 16:00", severity: "Info" },
  { user: "Sarah Principal", action: "Created new user account - lecturer@riverside.edu", ip: "192.168.1.25", timestamp: "Mar 9, 2025 10:30", severity: "Info" },
  { user: "System", action: "Database backup completed", ip: "127.0.0.1", timestamp: "Mar 9, 2025 02:00", severity: "Info" },
  { user: "Unknown", action: "Brute force attack detected - 200 failed attempts", ip: "203.0.113.5", timestamp: "Mar 8, 2025 03:20", severity: "Critical" },
]

export default function SecurityPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Security Logs</h1>
        <p className="text-muted-foreground">Monitor security events and audit trails across the platform.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card><CardHeader className="pb-2"><CardTitle className="text-sm">Critical Alerts</CardTitle></CardHeader><CardContent><p className="text-2xl font-bold text-red-600">2</p><p className="text-xs text-muted-foreground">Requires immediate attention</p></CardContent></Card>
        <Card><CardHeader className="pb-2"><CardTitle className="text-sm">Total Events (24h)</CardTitle></CardHeader><CardContent><p className="text-2xl font-bold">147</p><p className="text-xs text-muted-foreground">Across all institutions</p></CardContent></Card>
        <Card><CardHeader className="pb-2"><CardTitle className="text-sm">Unique IPs Blocked</CardTitle></CardHeader><CardContent><p className="text-2xl font-bold text-blue-600">23</p><p className="text-xs text-muted-foreground">This week</p></CardContent></Card>
      </div>

      <Card>
        <CardHeader><CardTitle>Event Log</CardTitle></CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b text-left text-muted-foreground">
                  <th className="pb-3 font-medium">User</th><th className="pb-3 font-medium">Action</th><th className="pb-3 font-medium">IP Address</th><th className="pb-3 font-medium">Timestamp</th><th className="pb-3 font-medium">Severity</th>
                </tr>
              </thead>
              <tbody>
                {logs.map((log, i) => (
                  <tr key={i} className="border-b last:border-0">
                    <td className="py-3 font-medium">{log.user}</td>
                    <td className="py-3 max-w-xs truncate">{log.action}</td>
                    <td className="py-3 text-muted-foreground font-mono text-xs">{log.ip}</td>
                    <td className="py-3 text-muted-foreground text-xs">{log.timestamp}</td>
                    <td className="py-3">
                      <span className={`text-xs px-2 py-1 rounded-full ${
                        log.severity === "Critical" ? "bg-red-100 text-red-800" :
                        log.severity === "Warning" ? "bg-yellow-100 text-yellow-800" :
                        "bg-blue-100 text-blue-800"
                      }`}>{log.severity}</span>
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