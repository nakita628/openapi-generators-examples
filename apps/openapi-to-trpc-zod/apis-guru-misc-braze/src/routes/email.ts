import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const emailRouter = t.router({
  getEmailHardBounces: t.procedure
    .input(
      z.object({
        start_date: z
          .string()
          .meta({ examples: ['2019-01-01'] })
          .exactOptional(),
        end_date: z
          .string()
          .meta({ examples: ['2019-02-01'] })
          .exactOptional(),
        limit: z
          .string()
          .meta({ examples: ['100'] })
          .exactOptional(),
        offset: z
          .string()
          .meta({ examples: ['1'] })
          .exactOptional(),
        email: z
          .string()
          .meta({ examples: ['example@braze.com'] })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmailUnsubscribes: t.procedure
    .input(
      z.object({
        start_date: z
          .string()
          .meta({ examples: ['2020-01-01'] })
          .exactOptional(),
        end_date: z
          .string()
          .meta({ examples: ['2020-02-01'] })
          .exactOptional(),
        limit: z
          .string()
          .meta({ examples: ['1'] })
          .exactOptional(),
        offset: z
          .string()
          .meta({ examples: ['1'] })
          .exactOptional(),
        sort_direction: z
          .string()
          .meta({ examples: ['desc'] })
          .exactOptional(),
        email: z
          .string()
          .meta({ examples: ['example@braze.com'] })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
