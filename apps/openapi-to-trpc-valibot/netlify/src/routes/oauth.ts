import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { AccessTokenSchema, TicketSchema } from '../components'

const t = initTRPC.create()

export const oauthRouter = t.router({
  postOauthTickets: t.procedure
    .input(v.object({ client_id: v.string(), message: v.optional(v.string()) }))
    .output(TicketSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOauthTicketsTicketId: t.procedure
    .input(v.object({ ticket_id: v.string() }))
    .output(TicketSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOauthTicketsTicketIdExchange: t.procedure
    .input(v.object({ ticket_id: v.string() }))
    .output(AccessTokenSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
