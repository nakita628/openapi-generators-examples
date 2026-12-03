import { os } from '@orpc/server'
import * as v from 'valibot'
import { AccessTokenSchema, TicketSchema } from '../components'

export const postOauthTickets = os
  .route({
    method: 'POST',
    path: '/oauth/tickets',
    tags: ['ticket'],
    summary: 'Create an OAuth ticket',
    successStatus: 201,
  })
  .input(v.object({ client_id: v.string(), message: v.optional(v.string()) }))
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
  .input(v.object({ ticket_id: v.string() }))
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
  .input(v.object({ ticket_id: v.string() }))
  .output(AccessTokenSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
