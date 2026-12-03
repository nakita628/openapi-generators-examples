import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeDataSourceRequestSchema, DescribeDataSourceResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSKendraFrontendServiceDescribeDataSourceRouter = t.router({
  postXAmzTargetAWSKendraFrontendServiceDescribeDataSource: t.procedure
    .input(DescribeDataSourceRequestSchema)
    .output(DescribeDataSourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
