import { initTRPC, TRPCError } from '@trpc/server'
import { TestMetricFilterRequestSchema, TestMetricFilterResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLogs20140328TestMetricFilterRouter = t.router({
  postXAmzTargetLogs20140328TestMetricFilter: t.procedure
    .input(TestMetricFilterRequestSchema)
    .output(TestMetricFilterResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
