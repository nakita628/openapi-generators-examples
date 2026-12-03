import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const segmentsRouter = t.router({
  getSegmentsDataSeries: t.procedure
    .input(
      z.object({
        segment_id: z
          .string()
          .meta({ examples: ['{{segment_identifier}}'] })
          .exactOptional(),
        length: z
          .string()
          .meta({ examples: ['14'] })
          .exactOptional(),
        ending_at: z
          .string()
          .meta({ examples: ['2018-06-27T23:59:59-5:00'] })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSegmentsDetails: t.procedure
    .input(
      z.object({
        segment_id: z
          .string()
          .meta({ examples: ['{{segment_identifier}}'] })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSegmentsList: t.procedure
    .input(
      z.object({
        page: z
          .string()
          .meta({ examples: ['1'] })
          .exactOptional(),
        sort_direction: z
          .string()
          .meta({ examples: ['desc'] })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
