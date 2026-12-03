import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeJobRequestSchema, DescribeJobResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSIESnowballJobManagementServiceDescribeJobRouter = t.router({
  postXAmzTargetAWSIESnowballJobManagementServiceDescribeJob: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeJobRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeJobResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
