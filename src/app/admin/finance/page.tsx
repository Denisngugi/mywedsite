"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const transactions = [
  { id: "INV-001", student: "Alice Johnson", desc: "Tuition Fee - Fall 2025", amount: 2500, date: "Aug 20, 2025", status: "Paid" },
  { id: "INV-002", student: "Bob Smith", desc: "Tuition Fee - Fall 2025", amount: 2500, date: "Aug 18, 2025", status: "Paid" },
  { id: "INV-003", student: "Charlie Brown", desc: "Lab Fee", amount: 300, date: "Sep 1, 2025", status: "Pending" },
  { id: "INV-004", student: "Diana Prince", desc: "Library Fee", amount: 150, date: "Sep 5, 2025", status: "Overdue" },
  { id: "INV-005", student: "Eve Davis", desc: "Tuition Fee - Fall 2025", amount: 2500, date: "Aug 15, 2025", status: "Paid" },
]

export default function FinancePage() {
  const revenue = transactions.filter(t => t.status === "Paid").reduce((acc, t) => acc + t.amount, 0)
  const outstanding = transactions.filter(t => t.status !== "Paid").reduce((acc, t) => acc + t.amount, 0)

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Finance</h1>
        <p className="text-muted-foreground">Institution-wide financial management.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        <Card><CardHeader className="pb-2"><CardTitle className="text-sm">Revenue Collected</CardTitle></CardHeader><CardContent><p className="text-2xl font-bold text-green-600">${revenue.toLocaleString()}</p></CardContent></Card>
        <Card><CardHeader className="pb-2"><CardTitle className="text-sm">Outstanding</CardTitle></CardHeader><CardContent><p className="text-2xl font-bold text-red-600">${outstanding.toLocaleString()}</p></CardContent></Card>
        <Card><CardHeader className="pb-2"><CardTitle className="text-sm">Pending Invoices</CardTitle></CardHeader><CardContent><p className="text-2xl font-bold text-yellow-600">3</p></CardContent></Card>
        <Card><CardHeader className="pb-2"><CardTitle className="text-sm">This Month</CardTitle></CardHeader><CardContent><p className="text-2xl font-bold">$8,450</p></CardContent></Card>
      </div>

      <Card>
        <CardHeader><CardTitle>Recent Transactions</CardTitle></CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b text-left text-muted-foreground">
                  <th className="pb-3 font-medium">Invoice</th><th className="pb-3 font-medium">Student</th><th className="pb-3 font-medium">Description</th><th className="pb-3 font-medium">Amount</th><th className="pb-3 font-medium">Date</th><th className="pb-3 font-medium">Status</th>
                </tr>
              </thead>
              <tbody>
                {transactions.map((t) => (
                  <tr key={t.id} className="border-b last:border-0">
                    <td className="py-3 font-medium">{t.id}</td>
                    <td className="py-3">{t.student}</td>
                    <td className="py-3 text-muted-foreground">{t.desc}</td>
                    <td className="py-3">${t.amount}</td>
                    <td className="py-3">{t.date}</td>
                    <td className="py-3">
                      <span className={`text-xs px-2 py-1 rounded-full ${
                        t.status === "Paid" ? "bg-green-100 text-green-800" :
                        t.status === "Pending" ? "bg-yellow-100 text-yellow-800" :
                        "bg-red-100 text-red-800"
                      }`}>{t.status}</span>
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