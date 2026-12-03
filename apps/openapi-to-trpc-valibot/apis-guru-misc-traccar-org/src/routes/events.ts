import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { EventSchema } from '../components'

const t = initTRPC.create()

export const eventsRouter = t.router({
  getEventsId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(EventSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
