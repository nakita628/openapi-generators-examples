import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeStackSummaryRequestSchema, DescribeStackSummaryResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOpsWorks20130218DescribeStackSummaryRouter = t.router({
  postXAmzTargetOpsWorks20130218DescribeStackSummary: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeStackSummaryRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeStackSummaryResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
