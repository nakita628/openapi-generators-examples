import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .input(type({ ticketId: type('string.uuid') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
