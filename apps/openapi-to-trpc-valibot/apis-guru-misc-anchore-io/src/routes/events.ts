import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { EventResponseSchema, EventsListSchema } from '../components'

const t = initTRPC.create()

export const eventsRouter = t.router({
  getEvents: t.procedure
    .input(
      v.object({
        source_servicename: v.optional(v.string()),
        source_hostid: v.optional(v.string()),
        event_type: v.optional(v.pipe(v.string(), v.regex(/^[a-z0-9-_.*]+$/))),
        resource_type: v.optional(v.string()),
        resource_id: v.optional(v.string()),
        level: v.optional(v.string()),
        since: v.optional(v.string()),
        before: v.optional(v.string()),
        page: v.optional(v.pipe(v.number(), v.integer()), 1),
        limit: v.optional(v.pipe(v.number(), v.integer()), 100),
      }),
    )
    .output(EventsListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEvents: t.procedure
    .input(v.partial(v.object({ before: v.string(), since: v.string(), level: v.string() })))
    .output(v.array(v.string()))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventsEventId: t.procedure
    .input(v.object({ eventId: v.string() }))
    .output(EventResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEventsEventId: t.procedure.input(v.object({ eventId: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
