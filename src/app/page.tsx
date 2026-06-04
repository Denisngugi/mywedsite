import Link from "next/link"

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="border-b">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-sm">CC</span>
            </div>
            <span className="font-bold text-xl">CampusCore</span>
          </div>
          <nav className="flex items-center gap-4">
            <Link
              href="/login"
              className="inline-flex h-9 items-center justify-center rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground shadow transition-colors hover:bg-primary/90"
            >
              Sign In
            </Link>
          </nav>
        </div>
      </header>
      <main className="flex-1">
        <section className="container mx-auto px-4 py-24 text-center">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
            All-in-One College Management
          </h1>
          <p className="mt-6 text-lg text-muted-foreground max-w-2xl mx-auto">
            From admissions and attendance to results and finance — CampusCore
            streamlines your institution&apos;s entire academic lifecycle with
            role-based access for students, lecturers, admin, and super admins.
          </p>
          <div className="mt-10 flex items-center justify-center gap-4">
            <Link
              href="/login"
              className="inline-flex h-11 items-center justify-center rounded-md bg-primary px-8 text-sm font-medium text-primary-foreground shadow transition-colors hover:bg-primary/90"
            >
              Get Started
            </Link>
            <Link
              href="#features"
              className="inline-flex h-11 items-center justify-center rounded-md border border-input bg-background px-8 text-sm font-medium shadow-sm transition-colors hover:bg-accent"
            >
              Learn More
            </Link>
          </div>
        </section>
        <section id="features" className="border-t py-20">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-12">
              Everything Your Institution Needs
            </h2>
            <div className="grid gap-6 md:grid-cols-3">
              {[
                {
                  title: "Student Management",
                  desc: "Admissions, attendance, marks, and academic records all in one place.",
                },
                {
                  title: "Finance & Fees",
                  desc: "Track payments, generate invoices, and manage fee collection seamlessly.",
                },
                {
                  title: "Results & Analytics",
                  desc: "Publish results with admin approval and get AI-powered risk insights.",
                },
              ].map((feature) => (
                <div
                  key={feature.title}
                  className="rounded-lg border p-6 shadow-sm"
                >
                  <h3 className="font-semibold text-lg mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <footer className="border-t py-6">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          &copy; {new Date().getFullYear()} CampusCore. All rights reserved.
        </div>
      </footer>
    </div>
  )
}