import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { TicketStateListSchema } from '../components'

const t = initTRPC.create()

export const ticketStatesRouter = t.router({
  getTicketStates: t.procedure
    .output(Schema.toStandardSchemaV1(TicketStateListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
