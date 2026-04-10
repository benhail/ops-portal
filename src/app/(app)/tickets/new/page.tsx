// src/app/(app)/tickets/new/page.tsx
import Link from 'next/link'
import prisma from '@/lib/prisma.server'
import { createTicket } from '../actions'

export default async function NewTicketPage() {
  const users = await prisma.user.findMany({
    orderBy: { name: 'asc' },
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
    },
  })

  const requesters = users.filter(
    (user) => user.role === 'ADMIN' || user.role === 'REQUESTER'
  )

  const assignees = users.filter(
    (user) => user.role === 'ADMIN' || user.role === 'AGENT'
  )

  return (
    <section className="mx-auto max-w-3xl">
      <div className="mb-6">
        <Link
          href="/tickets"
          className="text-sm font-medium text-slate-600 hover:text-slate-900"
        >
          ← Back to tickets
        </Link>
        <h2 className="mt-3 text-2xl font-bold tracking-tight">Create ticket</h2>
        <p className="mt-2 text-slate-600">
          Submit a new support or operations request.
        </p>
      </div>

      <form action={createTicket} className="space-y-6 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <div>
          <label htmlFor="title" className="mb-2 block text-sm font-medium text-slate-800">
            Title
          </label>
          <input
            id="title"
            name="title"
            type="text"
            required
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none ring-0 focus:border-slate-500"
            placeholder="Example: VPN access for finance analyst"
          />
        </div>

        <div>
          <label htmlFor="description" className="mb-2 block text-sm font-medium text-slate-800">
            Description
          </label>
          <textarea
            id="description"
            name="description"
            rows={5}
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none ring-0 focus:border-slate-500"
            placeholder="Add context, impact, and urgency."
          />
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <div>
            <label htmlFor="priority" className="mb-2 block text-sm font-medium text-slate-800">
              Priority
            </label>
            <select
              id="priority"
              name="priority"
              defaultValue="MEDIUM"
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none ring-0 focus:border-slate-500"
            >
              <option value="LOW">LOW</option>
              <option value="MEDIUM">MEDIUM</option>
              <option value="HIGH">HIGH</option>
              <option value="URGENT">URGENT</option>
            </select>
          </div>

          <div>
            <label htmlFor="requesterEmail" className="mb-2 block text-sm font-medium text-slate-800">
              Requester
            </label>
            <select
              id="requesterEmail"
              name="requesterEmail"
              required
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none ring-0 focus:border-slate-500"
            >
              <option value="">Select requester</option>
              {requesters.map((user) => (
                <option key={user.id} value={user.email}>
                  {user.name} ({user.email})
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label htmlFor="assigneeEmail" className="mb-2 block text-sm font-medium text-slate-800">
            Assignee
          </label>
          <select
            id="assigneeEmail"
            name="assigneeEmail"
            defaultValue=""
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none ring-0 focus:border-slate-500"
          >
            <option value="">Unassigned</option>
            {assignees.map((user) => (
              <option key={user.id} value={user.email}>
                {user.name} ({user.email})
              </option>
            ))}
          </select>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="submit"
            className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white"
          >
            Create ticket
          </button>

          <Link
            href="/tickets"
            className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700"
          >
            Cancel
          </Link>
        </div>
      </form>
    </section>
  )
}