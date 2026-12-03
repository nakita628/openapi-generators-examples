import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeServiceRequestSchema, DescribeServiceResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAppRunnerDescribeServiceRouter = t.router({
  postXAmzTargetAppRunnerDescribeService: t.procedure
    .input(DescribeServiceRequestSchema)
    .output(DescribeServiceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
