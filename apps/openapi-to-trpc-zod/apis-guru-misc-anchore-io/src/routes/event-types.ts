import { initTRPC, TRPCError } from '@trpc/server'
import { EventTypesListSchema } from '../components'

const t = initTRPC.create()

export const eventTypesRouter = t.router({
  getEventTypes: t.procedure.output(EventTypesListSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
