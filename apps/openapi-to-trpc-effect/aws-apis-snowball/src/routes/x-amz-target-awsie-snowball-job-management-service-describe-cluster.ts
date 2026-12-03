import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeClusterRequestSchema, DescribeClusterResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSIESnowballJobManagementServiceDescribeClusterRouter = t.router({
  postXAmzTargetAWSIESnowballJobManagementServiceDescribeCluster: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeClusterRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeClusterResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
