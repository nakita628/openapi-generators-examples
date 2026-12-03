import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { EventIncludeSchema, EventListSchema, EventSchema } from '../components'

const t = initTRPC.create()

export const eventsRouter = t.router({
  getEvents: t.procedure
    .input(
      v.object({
        jurisdiction: v.optional(
          v.pipe(v.string(), v.description('Filter by jurisdiction name or ID.')),
        ),
        deleted: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Return events marked as deleted?'),
        ),
        before: v.optional(
          v.pipe(
            v.string(),
            v.description('Limit results to those starting before a given datetime.'),
          ),
        ),
        after: v.optional(
          v.pipe(
            v.string(),
            v.description('Limit results to those starting before a given datetime.'),
          ),
        ),
        require_bills: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Limit results to events with associated bills.'),
        ),
        include: v.pipe(
          v.optional(v.array(EventIncludeSchema), []),
          v.description('Additional includes for the Event response.'),
        ),
        apikey: v.optional(v.string()),
        page: v.optional(v.pipe(v.number(), v.integer()), 1),
        per_page: v.optional(v.pipe(v.number(), v.integer()), 20),
      }),
    )
    .output(EventListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventsEventId: t.procedure
    .input(
      v.object({
        event_id: v.string(),
        include: v.pipe(
          v.optional(v.array(EventIncludeSchema), []),
          v.description('Additional includes for the Event response.'),
        ),
        apikey: v.optional(v.string()),
      }),
    )
    .output(EventSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
