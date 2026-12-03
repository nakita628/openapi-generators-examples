import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ApiResponseListPublishedWrittenQuestionSchema } from '../components'

const t = initTRPC.create()

export const EarlyDayMotionRouter = t.router({
  getEarlyDayMotionId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .output(ApiResponseListPublishedWrittenQuestionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
