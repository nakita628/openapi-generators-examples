import { os } from '@orpc/server'
import * as z from 'zod'
import { BuyMuseumTicketsSchema, MuseumTicketsConfirmationSchema } from '../components'

export const postTickets = os
  .route({
    method: 'POST',
    path: '/tickets',
    tags: ['Tickets'],
    summary: 'Buy museum tickets',
    description: 'Purchase museum tickets for general entry or special events.',
    successStatus: 201,
    successDescription: 'Created.',
  })
  .input(BuyMuseumTicketsSchema)
  .output(MuseumTicketsConfirmationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTicketsTicketIdQr = os
  .route({
    method: 'GET',
    path: '/tickets/{ticketId}/qr',
    tags: ['Tickets'],
    summary: 'Get ticket QR code',
    description: 'Return an image of your ticket with scannable QR code. Used for event entry.',
    successDescription: 'Scannable event ticket in image format.',
  })
  .input(
    z.object({ ticketId: z.uuid().meta({ examples: ['a54a57ca-36f8-421b-a6b4-2e8f26858a4c'] }) }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
