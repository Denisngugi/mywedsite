"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const invoices = [
  { id: "INV-001", description: "Tuition Fee - Fall 2025", amount: 2500, due: "2025-09-15", status: "Paid", paidOn: "2025-08-20" },
  { id: "INV-002", description: "Lab Fee", amount: 300, due: "2025-09-15", status: "Paid", paidOn: "2025-08-20" },
  { id: "INV-003", description: "Library Fee", amount: 150, due: "2025-10-01", status: "Unpaid", paidOn: null },
  { id: "INV-004", description: "Sports Fee", amount: 200, due: "2025-10-01", status: "Pending", paidOn: null },
]

export default function FeesPage() {
  const totalOwed = invoices.filter(i => i.status !== "Paid").reduce((acc, i) => acc + i.amount, 0)
  const totalPaid = invoices.filter(i => i.status === "Paid").reduce((acc, i) => acc + i.amount, 0)

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Fees & Payments</h1>
        <p className="text-muted-foreground">View invoices, track payments, and download receipts.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="pb-2"><CardTitle className="text-sm">Total Paid</CardTitle></CardHeader>
          <CardContent><p className="text-2xl font-bold text-green-600">${totalPaid.toLocaleString()}</p></CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2"><CardTitle className="text-sm">Outstanding</CardTitle></CardHeader>
          <CardContent><p className="text-2xl font-bold text-red-600">${totalOwed.toLocaleString()}</p></CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2"><CardTitle className="text-sm">Next Due Date</CardTitle></CardHeader>
          <CardContent><p className="text-2xl font-bold">Oct 1, 2025</p></CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader><CardTitle>Invoices & Receipts</CardTitle></CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b text-left text-muted-foreground">
                  <th className="pb-3 font-medium">Invoice</th>
                  <th className="pb-3 font-medium">Description</th>
                  <th className="pb-3 font-medium">Amount</th>
                  <th className="pb-3 font-medium">Due Date</th>
                  <th className="pb-3 font-medium">Status</th>
                  <th className="pb-3 font-medium">Receipt</th>
                </tr>
              </thead>
              <tbody>
                {invoices.map((inv) => (
                  <tr key={inv.id} className="border-b last:border-0">
                    <td className="py-3 font-medium">{inv.id}</td>
                    <td className="py-3">{inv.description}</td>
                    <td className="py-3">${inv.amount}</td>
                    <td className="py-3">{inv.due}</td>
                    <td className="py-3">
                      <span className={`text-xs px-2 py-1 rounded-full ${
                        inv.status === "Paid" ? "bg-green-100 text-green-800" :
                        inv.status === "Unpaid" ? "bg-red-100 text-red-800" :
                        "bg-yellow-100 text-yellow-800"
                      }`}>{inv.status}</span>
                    </td>
                    <td className="py-3">
                      {inv.status === "Paid" ? (
                        <button className="text-primary text-xs hover:underline">Download</button>
                      ) : (
                        <span className="text-xs text-muted-foreground">—</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader><CardTitle>Make a Payment</CardTitle></CardHeader>
        <CardContent>
          <div className="flex items-end gap-4">
            <div className="flex-1 space-y-2">
              <label className="text-sm font-medium">Amount ($)</label>
              <input type="number" placeholder="0.00" className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm" />
            </div>
            <button className="inline-flex items-center justify-center rounded-md bg-primary px-6 py-2 text-sm font-medium text-primary-foreground shadow hover:bg-primary/90">
              Pay Now
            </button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}