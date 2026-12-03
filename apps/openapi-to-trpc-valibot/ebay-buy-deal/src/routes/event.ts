import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { EventSchema, EventSearchResponseSchema } from '../components'

const t = initTRPC.create()

export const eventRouter = t.router({
  getEvent: t.procedure
    .input(v.partial(v.object({ limit: v.string(), offset: v.string() })))
    .output(EventSearchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventEventId: t.procedure
    .input(v.object({ event_id: v.string() }))
    .output(EventSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
