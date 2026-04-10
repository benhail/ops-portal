// src/app/(app)/tickets/[id]/edit/page.tsx
import Link from 'next/link'
import prisma from '@/lib/prisma.server'
import { updateTicket } from '../actions'

export default async function EditTicketPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params

  const [ticket, users] = await Promise.all([
    prisma.ticket.findUnique({
      where: { id },
      include: {
        requester: true,
        assignee: true,
      },
    }),
    prisma.user.findMany({
      orderBy: { name: 'asc' },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
      },
    }),
  ])

  if (!ticket) {
    return (
      <section>
        <h2 className="text-2xl font-bold tracking-tight">Ticket not found</h2>
        <Link
          href="/tickets"
          className="mt-4 inline-block rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700"
        >
          Back to tickets
        </Link>
      </section>
    )
  }

  const assignees = users.filter(
    (user) => user.role === 'ADMIN' || user.role === 'AGENT'
  )

  return (
    <section className="mx-auto max-w-3xl">
      <div className="mb-6">
        <Link
          href={`/tickets/${ticket.id}`}
          className="text-sm font-medium text-slate-600 hover:text-slate-900"
        >
          ← Back to ticket
        </Link>
        <h2 className="mt-3 text-2xl font-bold tracking-tight">Edit ticket</h2>
        <p className="mt-2 text-slate-600">
          Update the title, description, status, priority, and assignee.
        </p>
      </div>

      <form
        action={updateTicket}
        className="space-y-6 rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
      >
        <input type="hidden" name="id" value={ticket.id} />

        <div>
          <label htmlFor="title" className="mb-2 block text-sm font-medium text-slate-800">
            Title
          </label>
          <input
            id="title"
            name="title"
            type="text"
            required
            defaultValue={ticket.title}
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-slate-500"
          />
        </div>

        <div>
          <label htmlFor="description" className="mb-2 block text-sm font-medium text-slate-800">
            Description
          </label>
          <textarea
            id="description"
            name="description"
            rows={6}
            defaultValue={ticket.description ?? ''}
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-slate-500"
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
              defaultValue={ticket.priority}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-slate-500"
            >
              <option value="LOW">LOW</option>
              <option value="MEDIUM">MEDIUM</option>
              <option value="HIGH">HIGH</option>
              <option value="URGENT">URGENT</option>
            </select>
          </div>

          <div>
            <label htmlFor="status" className="mb-2 block text-sm font-medium text-slate-800">
              Status
            </label>
            <select
              id="status"
              name="status"
              defaultValue={ticket.status}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-slate-500"
            >
              <option value="OPEN">OPEN</option>
              <option value="IN_PROGRESS">IN_PROGRESS</option>
              <option value="BLOCKED">BLOCKED</option>
              <option value="RESOLVED">RESOLVED</option>
              <option value="CLOSED">CLOSED</option>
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
            defaultValue={ticket.assignee?.email ?? ''}
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-slate-500"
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
            Save changes
          </button>

          <Link
            href={`/tickets/${ticket.id}`}
            className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700"
          >
            Cancel
          </Link>
        </div>
      </form>
    </section>
  )
}