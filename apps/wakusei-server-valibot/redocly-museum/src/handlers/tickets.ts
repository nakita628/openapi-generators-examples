import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      ticketId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ examples: ['a54a57ca-36f8-421b-a6b4-2e8f26858a4c'] }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
