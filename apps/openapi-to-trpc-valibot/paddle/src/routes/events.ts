import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { EventSchema, EventTypeNameSchema, PaginatedMetaSchema } from '../components'

const t = initTRPC.create()

export const eventsRouter = t.router({
  getEvents: t.procedure
    .input(
      v.object({
        after: v.optional(v.string()),
        per_page: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(200)), 50),
        order_by: v.optional(v.string(), 'id[DESC]'),
        event_type: v.optional(v.array(EventTypeNameSchema)),
        filter: v.optional(v.string()),
        to: v.optional(v.string()),
        from: v.optional(v.string()),
      }),
    )
    .output(v.object({ data: v.array(EventSchema), meta: PaginatedMetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
