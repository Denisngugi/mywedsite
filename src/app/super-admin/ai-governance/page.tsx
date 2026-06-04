"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const models = [
  { name: "Dropout Risk Prediction", version: "v2.1.0", accuracy: "94.2%", status: "Active", lastRun: "Mar 10, 2025", flagged: 23 },
  { name: "Performance Forecasting", version: "v1.8.3", accuracy: "89.7%", status: "Active", lastRun: "Mar 10, 2025", flagged: 156 },
  { name: "Fee Default Prediction", version: "v1.5.0", accuracy: "91.3%", status: "Active", lastRun: "Mar 9, 2025", flagged: 12 },
  { name: "Anomaly Detection", version: "v2.3.1", accuracy: "96.8%", status: "Active", lastRun: "Mar 10, 2025", flagged: 7 },
  { name: "Natural Language Grading", version: "v0.9.0", accuracy: "82.1%", status: "Beta", lastRun: "Mar 8, 2025", flagged: 0 },
]

export default function AIGovernancePage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">AI Governance</h1>
        <p className="text-muted-foreground">Oversee AI model performance, ethics, and compliance.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        <Card><CardHeader className="pb-2"><CardTitle className="text-sm">Active Models</CardTitle></CardHeader><CardContent><p className="text-2xl font-bold">5</p></CardContent></Card>
        <Card><CardHeader className="pb-2"><CardTitle className="text-sm">Avg Accuracy</CardTitle></CardHeader><CardContent><p className="text-2xl font-bold text-green-600">91.7%</p></CardContent></Card>
        <Card><CardHeader className="pb-2"><CardTitle className="text-sm">Total Flags Raised</CardTitle></CardHeader><CardContent><p className="text-2xl font-bold text-yellow-600">198</p></CardContent></Card>
        <Card><CardHeader className="pb-2"><CardTitle className="text-sm">False Positive Rate</CardTitle></CardHeader><CardContent><p className="text-2xl font-bold text-blue-600">3.2%</p></CardContent></Card>
      </div>

      <Card>
        <CardHeader><CardTitle>AI Models</CardTitle></CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b text-left text-muted-foreground">
                  <th className="pb-3 font-medium">Model</th><th className="pb-3 font-medium">Version</th><th className="pb-3 font-medium">Accuracy</th><th className="pb-3 font-medium">Status</th><th className="pb-3 font-medium">Last Run</th><th className="pb-3 font-medium">Flags</th><th className="pb-3 font-medium">Actions</th>
                </tr>
              </thead>
              <tbody>
                {models.map((m) => (
                  <tr key={m.name} className="border-b last:border-0">
                    <td className="py-3 font-medium">{m.name}</td>
                    <td className="py-3 text-muted-foreground">{m.version}</td>
                    <td className="py-3">{m.accuracy}</td>
                    <td className="py-3">
                      <span className={`text-xs px-2 py-1 rounded-full ${
                        m.status === "Active" ? "bg-green-100 text-green-800" : "bg-yellow-100 text-yellow-800"
                      }`}>{m.status}</span>
                    </td>
                    <td className="py-3 text-muted-foreground">{m.lastRun}</td>
                    <td className="py-3">{m.flagged}</td>
                    <td className="py-3">
                      <div className="flex gap-2">
                        <button className="text-xs text-primary hover:underline">View</button>
                        <button className="text-xs text-primary hover:underline">Retrain</button>
                        <button className="text-xs text-red-600 hover:underline">Disable</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader><CardTitle>AI Policy & Compliance</CardTitle></CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between p-3 border rounded-md">
            <div>
              <p className="text-sm font-medium">Automated Decision-Making</p>
              <p className="text-xs text-muted-foreground">Allow AI to auto-flag students without human review</p>
            </div>
            <input type="checkbox" className="h-5 w-5" />
          </div>
          <div className="flex items-center justify-between p-3 border rounded-md">
            <div>
              <p className="text-sm font-medium">Data Retention</p>
              <p className="text-xs text-muted-foreground">Keep student data for AI training for 24 months</p>
            </div>
            <input type="checkbox" defaultChecked className="h-5 w-5" />
          </div>
          <div className="flex items-center justify-between p-3 border rounded-md">
            <div>
              <p className="text-sm font-medium">Bias Monitoring</p>
              <p className="text-xs text-muted-foreground">Run automated bias detection on all models weekly</p>
            </div>
            <input type="checkbox" defaultChecked className="h-5 w-5" />
          </div>
          <div className="pt-2">
            <button className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90">Save Governance Settings</button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}