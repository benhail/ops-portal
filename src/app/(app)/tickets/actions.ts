// src/app/(app)/tickets/actions.ts
'use server'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import prisma from '@/lib/prisma.server'

function getString(formData: FormData, key: string) {
  const value = formData.get(key)
  return typeof value === 'string' ? value.trim() : ''
}

export async function createTicket(formData: FormData) {
  const title = getString(formData, 'title')
  const description = getString(formData, 'description')
  const priority = getString(formData, 'priority')
  const requesterEmail = getString(formData, 'requesterEmail')
  const assigneeEmail = getString(formData, 'assigneeEmail')

  if (!title) {
    throw new Error('Title is required.')
  }

  if (!requesterEmail) {
    throw new Error('Requester email is required.')
  }

  if (!['LOW', 'MEDIUM', 'HIGH', 'URGENT'].includes(priority)) {
    throw new Error('Priority is invalid.')
  }

  const requester = await prisma.user.findUnique({
    where: { email: requesterEmail },
  })

  if (!requester) {
    throw new Error('Requester was not found.')
  }

  let assigneeId: string | undefined

  if (assigneeEmail) {
    const assignee = await prisma.user.findUnique({
      where: { email: assigneeEmail },
    })

    if (!assignee) {
      throw new Error('Assignee was not found.')
    }

    assigneeId = assignee.id
  }

  await prisma.ticket.create({
    data: {
      title,
      description: description || null,
      priority: priority as 'LOW' | 'MEDIUM' | 'HIGH' | 'URGENT',
      requesterId: requester.id,
      assigneeId,
    },
  })

  revalidatePath('/tickets')
  redirect('/tickets')
}