import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeApplicationRequestSchema, DescribeApplicationResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetKinesisAnalytics20180523DescribeApplicationRouter = t.router({
  postXAmzTargetKinesisAnalytics20180523DescribeApplication: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeApplicationRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeApplicationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
