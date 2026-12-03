import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeParametersRequestSchema, DescribeParametersResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonDAXV3DescribeParametersRouter = t.router({
  postXAmzTargetAmazonDAXV3DescribeParameters: t.procedure
    .input(DescribeParametersRequestSchema)
    .output(DescribeParametersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
