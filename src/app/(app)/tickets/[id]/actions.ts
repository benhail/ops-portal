// src/app/(app)/tickets/[id]/actions.ts
'use server'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import prisma from '@/lib/prisma.server'

function getString(formData: FormData, key: string) {
  const value = formData.get(key)
  return typeof value === 'string' ? value.trim() : ''
}

function isValidPriority(value: string) {
  return ['LOW', 'MEDIUM', 'HIGH', 'URGENT'].includes(value)
}

function isValidStatus(value: string) {
  return ['OPEN', 'IN_PROGRESS', 'BLOCKED', 'RESOLVED', 'CLOSED'].includes(value)
}

export async function updateTicket(formData: FormData) {
  const id = getString(formData, 'id')
  const title = getString(formData, 'title')
  const description = getString(formData, 'description')
  const priority = getString(formData, 'priority')
  const status = getString(formData, 'status')
  const assigneeEmail = getString(formData, 'assigneeEmail')

  if (!id) {
    throw new Error('Ticket id is required.')
  }

  if (!title) {
    throw new Error('Title is required.')
  }

  if (!isValidPriority(priority)) {
    throw new Error('Priority is invalid.')
  }

  if (!isValidStatus(status)) {
    throw new Error('Status is invalid.')
  }

  let assigneeId: string | null = null

  if (assigneeEmail) {
    const assignee = await prisma.user.findUnique({
      where: { email: assigneeEmail },
    })

    if (!assignee) {
      throw new Error('Assignee was not found.')
    }

    assigneeId = assignee.id
  }

  await prisma.ticket.update({
    where: { id },
    data: {
      title,
      description: description || null,
      priority: priority as 'LOW' | 'MEDIUM' | 'HIGH' | 'URGENT',
      status: status as 'OPEN' | 'IN_PROGRESS' | 'BLOCKED' | 'RESOLVED' | 'CLOSED',
      assigneeId,
    },
  })

  revalidatePath('/tickets')
  revalidatePath(`/tickets/${id}`)
  redirect(`/tickets/${id}`)
}

export async function updateTicketStatus(formData: FormData) {
  const id = getString(formData, 'id')
  const status = getString(formData, 'status')

  if (!id) {
    throw new Error('Ticket id is required.')
  }

  if (!isValidStatus(status)) {
    throw new Error('Status is invalid.')
  }

  await prisma.ticket.update({
    where: { id },
    data: {
      status: status as 'OPEN' | 'IN_PROGRESS' | 'BLOCKED' | 'RESOLVED' | 'CLOSED',
    },
  })

  revalidatePath('/tickets')
  revalidatePath(`/tickets/${id}`)
}