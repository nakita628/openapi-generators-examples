import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GetMinuteUsageResponseSchema } from '../components'

const t = initTRPC.create()

export const minuteUsageRouter = t.router({
  postMinuteUsage: t.procedure
    .input(
      z.object({
        month: z
          .int()
          .min(1)
          .max(12)
          .meta({ description: 'The month being requested, with a value of 1-12.' }),
        year: z
          .int()
          .min(2018)
          .max(3000)
          .meta({ description: 'The year being requested, in the format of YYYY.' }),
      }),
    )
    .output(GetMinuteUsageResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
