import Link from 'next/link'
import prisma from '@/lib/prisma.server'

export default async function TicketsPage() {
  const tickets = await prisma.ticket.findMany({
    orderBy: { createdAt: 'desc' },
    include: {
      requester: true,
      assignee: true,
      comments: {
        orderBy: { createdAt: 'desc' },
        take: 1,
      },
    },
  })

  return (
    <section>
      <div className="mb-6 flex items-start justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Tickets</h2>
          <p className="mt-2 text-slate-600">
            Ticket listing with links to detail and edit workflows.
          </p>
        </div>

        <Link
          href="/tickets/new"
          className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white"
        >
          New ticket
        </Link>
      </div>

      <div className="space-y-4">
        {tickets.map((ticket) => (
          <article
            key={ticket.id}
            className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <Link
                  href={`/tickets/${ticket.id}`}
                  className="text-lg font-semibold text-slate-900 hover:underline"
                >
                  {ticket.title}
                </Link>
                <p className="mt-1 text-sm text-slate-600">
                  {ticket.description ?? 'No description provided.'}
                </p>
              </div>

              <div className="text-right text-sm">
                <p className="font-medium text-slate-800">{ticket.status}</p>
                <p className="text-slate-500">{ticket.priority}</p>
              </div>
            </div>

            <div className="mt-4 grid gap-2 text-sm text-slate-600 md:grid-cols-3">
              <p>
                <span className="font-medium text-slate-800">Requester:</span>{' '}
                {ticket.requester.name}
              </p>
              <p>
                <span className="font-medium text-slate-800">Assignee:</span>{' '}
                {ticket.assignee?.name ?? 'Unassigned'}
              </p>
              <p>
                <span className="font-medium text-slate-800">Comments:</span>{' '}
                {ticket.comments.length > 0 ? 'Has activity' : 'No comments yet'}
              </p>
            </div>

            <div className="mt-4 flex gap-3">
              <Link
                href={`/tickets/${ticket.id}`}
                className="rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium text-slate-700"
              >
                View
              </Link>
              <Link
                href={`/tickets/${ticket.id}/edit`}
                className="rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium text-slate-700"
              >
                Edit
              </Link>
            </div>
          </article>
        ))}

        {tickets.length === 0 && (
          <div className="rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center text-slate-500">
            No tickets found.
          </div>
        )}
      </div>
    </section>
  )
}