import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeDataSourceRequestSchema, DescribeDataSourceResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSKendraFrontendServiceDescribeDataSourceRouter = t.router({
  postXAmzTargetAWSKendraFrontendServiceDescribeDataSource: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeDataSourceRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeDataSourceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
