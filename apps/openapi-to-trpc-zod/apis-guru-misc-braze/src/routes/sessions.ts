import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const sessionsRouter = t.router({
  getSessionsDataSeries: t.procedure
    .input(
      z.object({
        length: z
          .string()
          .meta({ examples: ['14'] })
          .exactOptional(),
        unit: z
          .string()
          .meta({ examples: ['day'] })
          .exactOptional(),
        ending_at: z
          .string()
          .meta({ examples: ['2018-06-28T23:59:59-5:00'] })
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
})
