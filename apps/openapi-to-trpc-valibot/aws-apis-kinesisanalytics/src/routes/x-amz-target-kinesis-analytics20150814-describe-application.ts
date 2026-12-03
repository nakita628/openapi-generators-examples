import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeApplicationRequestSchema, DescribeApplicationResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetKinesisAnalytics20150814DescribeApplicationRouter = t.router({
  postXAmzTargetKinesisAnalytics20150814DescribeApplication: t.procedure
    .input(DescribeApplicationRequestSchema)
    .output(DescribeApplicationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
