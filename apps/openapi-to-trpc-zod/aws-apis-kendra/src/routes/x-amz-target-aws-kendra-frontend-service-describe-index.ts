import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeIndexRequestSchema, DescribeIndexResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSKendraFrontendServiceDescribeIndexRouter = t.router({
  postXAmzTargetAWSKendraFrontendServiceDescribeIndex: t.procedure
    .input(DescribeIndexRequestSchema)
    .output(DescribeIndexResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
