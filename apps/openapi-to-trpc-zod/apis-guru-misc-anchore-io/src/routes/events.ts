import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { EventResponseSchema, EventsListSchema } from '../components'

const t = initTRPC.create()

export const eventsRouter = t.router({
  getEvents: t.procedure
    .input(
      z.object({
        source_servicename: z.string().exactOptional(),
        source_hostid: z.string().exactOptional(),
        event_type: z
          .string()
          .regex(/^[a-z0-9-_.*]+$/)
          .exactOptional(),
        resource_type: z.string().exactOptional(),
        resource_id: z.string().exactOptional(),
        level: z.string().exactOptional(),
        since: z.string().exactOptional(),
        before: z.string().exactOptional(),
        page: z.int().default(1).exactOptional(),
        limit: z.int().default(100).exactOptional(),
      }),
    )
    .output(EventsListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEvents: t.procedure
    .input(
      z.object({
        before: z.string().exactOptional(),
        since: z.string().exactOptional(),
        level: z.string().exactOptional(),
      }),
    )
    .output(z.array(z.string()))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventsEventId: t.procedure
    .input(z.object({ eventId: z.string() }))
    .output(EventResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEventsEventId: t.procedure.input(z.object({ eventId: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
