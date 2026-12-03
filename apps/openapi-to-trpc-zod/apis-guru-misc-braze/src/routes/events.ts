import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const eventsRouter = t.router({
  getEventsDataSeries: t.procedure
    .input(
      z.object({
        event: z
          .string()
          .meta({ examples: ['event_name'] })
          .exactOptional(),
        length: z
          .string()
          .meta({ examples: ['24'] })
          .exactOptional(),
        unit: z
          .string()
          .meta({ examples: ['hour'] })
          .exactOptional(),
        ending_at: z
          .string()
          .meta({ examples: ['2014-12-10T23:59:59-05:00'] })
          .exactOptional(),
        app_id: z
          .string()
          .meta({ examples: ['{{app_identifier}}'] })
          .exactOptional(),
        segment_id: z
          .string()
          .meta({ examples: ['{{segment_identifier}}'] })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventsList: t.procedure
    .input(
      z.object({
        page: z
          .string()
          .meta({ examples: ['3'] })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
