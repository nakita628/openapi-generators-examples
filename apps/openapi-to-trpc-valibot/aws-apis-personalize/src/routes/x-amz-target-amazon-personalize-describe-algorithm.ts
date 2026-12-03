import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeAlgorithmRequestSchema, DescribeAlgorithmResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonPersonalizeDescribeAlgorithmRouter = t.router({
  postXAmzTargetAmazonPersonalizeDescribeAlgorithm: t.procedure
    .input(DescribeAlgorithmRequestSchema)
    .output(DescribeAlgorithmResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
