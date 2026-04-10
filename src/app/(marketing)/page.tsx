// src/app/(marketing)/page.tsx
import Link from 'next/link'

export default function MarketingHomePage() {
  return (
    <main className="min-h-screen bg-white text-slate-900">
      <section className="mx-auto flex min-h-screen max-w-5xl flex-col justify-center px-6 py-16">
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-slate-500">
          Ops Portal
        </p>
        <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-6xl">
          Internal support and operations, structured from day one.
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-slate-600">
          This project is our real-world Next.js training ground: routing,
          layouts, auth, database, testing, CI/CD, and releases.
        </p>

        <div className="mt-8 flex gap-4">
          <Link
            href="/dashboard"
            className="rounded-lg bg-slate-900 px-5 py-3 text-sm font-medium text-white"
          >
            Go to dashboard
          </Link>

          <Link
            href="/tickets"
            className="rounded-lg border border-slate-300 px-5 py-3 text-sm font-medium text-slate-700"
          >
            View tickets
          </Link>
        </div>
      </section>
    </main>
  )
}