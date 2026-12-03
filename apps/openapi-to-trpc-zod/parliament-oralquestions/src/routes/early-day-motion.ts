import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ApiResponseListPublishedWrittenQuestionSchema } from '../components'

const t = initTRPC.create()

export const EarlyDayMotionRouter = t.router({
  getEarlyDayMotionId: t.procedure
    .input(z.object({ id: z.int32() }))
    .output(ApiResponseListPublishedWrittenQuestionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
