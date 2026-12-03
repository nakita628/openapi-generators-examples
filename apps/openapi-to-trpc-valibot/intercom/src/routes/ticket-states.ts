import { initTRPC, TRPCError } from '@trpc/server'
import { TicketStateListSchema } from '../components'

const t = initTRPC.create()

export const ticketStatesRouter = t.router({
  getTicketStates: t.procedure.output(TicketStateListSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
