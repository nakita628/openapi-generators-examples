import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeClusterRequestSchema, DescribeClusterResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSIESnowballJobManagementServiceDescribeClusterRouter = t.router({
  postXAmzTargetAWSIESnowballJobManagementServiceDescribeCluster: t.procedure
    .input(DescribeClusterRequestSchema)
    .output(DescribeClusterResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
