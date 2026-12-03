import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const feedRouter = t.router({
  getFeedDataSeries: t.procedure
    .input(
      z.object({
        card_id: z
          .string()
          .meta({ examples: ['{{card_identifier}}'] })
          .exactOptional(),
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
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFeedDetails: t.procedure
    .input(
      z.object({
        card_id: z
          .string()
          .meta({ examples: ['{{card_identifier}}'] })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFeedList: t.procedure
    .input(
      z.object({
        page: z
          .string()
          .meta({ examples: ['1'] })
          .exactOptional(),
        include_archived: z
          .string()
          .meta({ examples: ['true'] })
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
