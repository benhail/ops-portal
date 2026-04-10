// src/app/(app)/tickets/[id]/page.tsx
import Link from 'next/link'
import prisma from '@/lib/prisma.server'
import { updateTicketStatus } from './actions'

export default async function TicketDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params

  const ticket = await prisma.ticket.findUnique({
    where: { id },
    include: {
      requester: true,
      assignee: true,
      comments: {
        include: {
          author: true,
        },
        orderBy: { createdAt: 'desc' },
      },
    },
  })

  if (!ticket) {
    return (
      <section>
        <h2 className="text-2xl font-bold tracking-tight">Ticket not found</h2>
        <p className="mt-2 text-slate-600">
          The requested ticket does not exist.
        </p>
        <Link
          href="/tickets"
          className="mt-4 inline-block rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700"
        >
          Back to tickets
        </Link>
      </section>
    )
  }

  const statusOptions = ['OPEN', 'IN_PROGRESS', 'BLOCKED', 'RESOLVED', 'CLOSED']

  return (
    <section className="mx-auto max-w-4xl space-y-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <Link
            href="/tickets"
            className="text-sm font-medium text-slate-600 hover:text-slate-900"
          >
            ← Back to tickets
          </Link>
          <h2 className="mt-3 text-3xl font-bold tracking-tight">{ticket.title}</h2>
          <p className="mt-2 text-slate-600">
            Detailed ticket view with edit and status controls.
          </p>
        </div>

        <Link
          href={`/tickets/${ticket.id}/edit`}
          className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white"
        >
          Edit ticket
        </Link>
      </div>

      <article className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <p className="text-sm text-slate-500">Status</p>
            <p className="mt-1 font-medium text-slate-900">{ticket.status}</p>
          </div>

          <div>
            <p className="text-sm text-slate-500">Priority</p>
            <p className="mt-1 font-medium text-slate-900">{ticket.priority}</p>
          </div>

          <div>
            <p className="text-sm text-slate-500">Requester</p>
            <p className="mt-1 font-medium text-slate-900">{ticket.requester.name}</p>
            <p className="text-sm text-slate-600">{ticket.requester.email}</p>
          </div>

          <div>
            <p className="text-sm text-slate-500">Assignee</p>
            <p className="mt-1 font-medium text-slate-900">
              {ticket.assignee?.name ?? 'Unassigned'}
            </p>
            <p className="text-sm text-slate-600">
              {ticket.assignee?.email ?? 'No assignee set'}
            </p>
          </div>
        </div>

        <div className="mt-6">
          <p className="text-sm text-slate-500">Description</p>
          <p className="mt-2 whitespace-pre-line text-slate-700">
            {ticket.description ?? 'No description provided.'}
          </p>
        </div>
      </article>

      <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <h3 className="text-lg font-semibold">Quick status update</h3>
        <p className="mt-1 text-sm text-slate-600">
          Change the ticket state without opening the full edit form.
        </p>

        <div className="mt-4 flex flex-wrap gap-3">
          {statusOptions.map((status) => (
            <form key={status} action={updateTicketStatus}>
              <input type="hidden" name="id" value={ticket.id} />
              <input type="hidden" name="status" value={status} />
              <button
                type="submit"
                className="rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
              >
                {status}
              </button>
            </form>
          ))}
        </div>
      </section>

      <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <h3 className="text-lg font-semibold">Activity</h3>

        <div className="mt-4 space-y-4">
          {ticket.comments.length > 0 ? (
            ticket.comments.map((comment) => (
              <article
                key={comment.id}
                className="rounded-lg border border-slate-200 p-4"
              >
                <div className="flex items-center justify-between gap-4">
                  <p className="font-medium text-slate-900">{comment.author.name}</p>
                  <p className="text-sm text-slate-500">
                    {new Date(comment.createdAt).toLocaleString()}
                  </p>
                </div>
                <p className="mt-2 text-slate-700">{comment.body}</p>
              </article>
            ))
          ) : (
            <p className="text-slate-500">No comments yet.</p>
          )}
        </div>
      </section>
    </section>
  )
}