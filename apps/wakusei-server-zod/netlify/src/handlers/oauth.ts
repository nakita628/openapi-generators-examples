import { os } from '@orpc/server'
import * as z from 'zod'
import { AccessTokenSchema, TicketSchema } from '../components'

export const postOauthTickets = os
  .route({
    method: 'POST',
    path: '/oauth/tickets',
    tags: ['ticket'],
    summary: 'Create an OAuth ticket',
    successStatus: 201,
  })
  .input(z.object({ client_id: z.string(), message: z.string().exactOptional() }))
  .output(TicketSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOauthTicketsTicketId = os
  .route({
    method: 'GET',
    path: '/oauth/tickets/{ticket_id}',
    tags: ['ticket'],
    summary: 'Get an OAuth ticket',
    successDescription: 'ok',
  })
  .input(z.object({ ticket_id: z.string() }))
  .output(TicketSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOauthTicketsTicketIdExchange = os
  .route({
    method: 'POST',
    path: '/oauth/tickets/{ticket_id}/exchange',
    tags: ['accessToken'],
    summary: 'Exchange an OAuth ticket for an access token',
    successStatus: 201,
    successDescription: 'ok',
  })
  .input(z.object({ ticket_id: z.string() }))
  .output(AccessTokenSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
