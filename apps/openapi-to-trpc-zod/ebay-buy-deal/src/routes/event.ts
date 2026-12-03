import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { EventSchema, EventSearchResponseSchema } from '../components'

const t = initTRPC.create()

export const eventRouter = t.router({
  getEvent: t.procedure
    .input(z.object({ limit: z.string().exactOptional(), offset: z.string().exactOptional() }))
    .output(EventSearchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventEventId: t.procedure
    .input(z.object({ event_id: z.string() }))
    .output(EventSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
