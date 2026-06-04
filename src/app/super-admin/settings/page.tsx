"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default function SettingsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">System Settings</h1>
        <p className="text-muted-foreground">Configure global platform settings.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader><CardTitle>General</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Platform Name</label>
              <input defaultValue="CampusCore" className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Support Email</label>
              <input defaultValue="support@campuscore.dev" className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Default Language</label>
              <select defaultValue="en" className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm">
                <option value="en">English</option>
                <option value="fr">French</option>
                <option value="sw">Swahili</option>
              </select>
            </div>
            <div className="flex items-center justify-between">
              <div><p className="text-sm font-medium">Allow Self-Registration</p><p className="text-xs text-muted-foreground">Let users sign up without admin invite</p></div>
              <input type="checkbox" defaultChecked className="h-5 w-5 rounded border-gray-300" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle>Notifications</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div><p className="text-sm font-medium">Email Notifications</p><p className="text-xs text-muted-foreground">Send system alerts via email</p></div>
              <input type="checkbox" defaultChecked className="h-5 w-5" />
            </div>
            <div className="flex items-center justify-between">
              <div><p className="text-sm font-medium">SMS Alerts</p><p className="text-xs text-muted-foreground">Send urgent alerts via SMS</p></div>
              <input type="checkbox" className="h-5 w-5" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">SMS Provider API Key</label>
              <input type="password" placeholder="••••••••" className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm" />
            </div>
            <div className="pt-2">
              <button className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90">Save Settings</button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle>Data & Backup</CardTitle></CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center justify-between p-3 border rounded-md">
              <div><p className="text-sm font-medium">Auto-backup</p><p className="text-xs text-muted-foreground">Daily at 02:00 AM</p></div>
              <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full">Active</span>
            </div>
            <div className="flex items-center justify-between p-3 border rounded-md">
              <div><p className="text-sm font-medium">Last Backup</p><p className="text-xs text-muted-foreground">Mar 11, 2025 02:00 AM</p></div>
              <button className="text-xs text-primary hover:underline">Download</button>
            </div>
            <button className="w-full rounded-md border px-4 py-2 text-sm hover:bg-accent">Trigger Manual Backup</button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle>Billing & Subscription</CardTitle></CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center justify-between p-3 border rounded-md">
              <div><p className="text-sm font-medium">Current Plan</p><p className="text-xs text-muted-foreground">Enterprise · 12 institutions</p></div>
              <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full">Active</span>
            </div>
            <div className="flex items-center justify-between p-3 border rounded-md">
              <div><p className="text-sm font-medium">Next Billing</p><p className="text-xs text-muted-foreground">Apr 1, 2025 · $4,800</p></div>
              <button className="text-xs text-primary hover:underline">Manage</button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}