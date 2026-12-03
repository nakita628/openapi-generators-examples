import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { GetMinuteUsageResponseSchema } from '../components'

const t = initTRPC.create()

export const minuteUsageRouter = t.router({
  postMinuteUsage: t.procedure
    .input(
      v.object({
        month: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(12)),
          v.description('The month being requested, with a value of 1-12.'),
        ),
        year: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(2018), v.maxValue(3000)),
          v.description('The year being requested, in the format of YYYY.'),
        ),
      }),
    )
    .output(GetMinuteUsageResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
