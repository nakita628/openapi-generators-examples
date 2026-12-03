import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { AccessTokenSchema, TicketSchema } from '../components'

const t = initTRPC.create()

export const oauthRouter = t.router({
  postOauthTickets: t.procedure
    .input(z.object({ client_id: z.string(), message: z.string().exactOptional() }))
    .output(TicketSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOauthTicketsTicketId: t.procedure
    .input(z.object({ ticket_id: z.string() }))
    .output(TicketSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOauthTicketsTicketIdExchange: t.procedure
    .input(z.object({ ticket_id: z.string() }))
    .output(AccessTokenSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
