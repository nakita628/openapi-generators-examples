import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeApplicationRequestSchema, DescribeApplicationResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetKinesisAnalytics20150814DescribeApplicationRouter = t.router({
  postXAmzTargetKinesisAnalytics20150814DescribeApplication: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeApplicationRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeApplicationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
