import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { EventIncludeSchema, EventListSchema, EventSchema } from '../components'

const t = initTRPC.create()

export const eventsRouter = t.router({
  getEvents: t.procedure
    .input(
      z.object({
        jurisdiction: z
          .string()
          .meta({ description: 'Filter by jurisdiction name or ID.' })
          .exactOptional(),
        deleted: z
          .boolean()
          .default(false)
          .meta({ description: 'Return events marked as deleted?' })
          .exactOptional(),
        before: z
          .string()
          .meta({ description: 'Limit results to those starting before a given datetime.' })
          .exactOptional(),
        after: z
          .string()
          .meta({ description: 'Limit results to those starting before a given datetime.' })
          .exactOptional(),
        require_bills: z
          .boolean()
          .default(false)
          .meta({ description: 'Limit results to events with associated bills.' })
          .exactOptional(),
        include: z
          .array(EventIncludeSchema)
          .default([])
          .meta({ description: 'Additional includes for the Event response.' })
          .exactOptional(),
        apikey: z.string().exactOptional(),
        page: z.int().default(1).exactOptional(),
        per_page: z.int().default(20).exactOptional(),
      }),
    )
    .output(EventListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventsEventId: t.procedure
    .input(
      z.object({
        event_id: z.string(),
        include: z
          .array(EventIncludeSchema)
          .default([])
          .meta({ description: 'Additional includes for the Event response.' })
          .exactOptional(),
        apikey: z.string().exactOptional(),
      }),
    )
    .output(EventSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
