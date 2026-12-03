import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeJobRequestSchema, DescribeJobResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSIESnowballJobManagementServiceDescribeJobRouter = t.router({
  postXAmzTargetAWSIESnowballJobManagementServiceDescribeJob: t.procedure
    .input(DescribeJobRequestSchema)
    .output(DescribeJobResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
