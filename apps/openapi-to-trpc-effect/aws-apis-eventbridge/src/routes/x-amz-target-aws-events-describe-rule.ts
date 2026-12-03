import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeRuleRequestSchema, DescribeRuleResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSEventsDescribeRuleRouter = t.router({
  postXAmzTargetAWSEventsDescribeRule: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeRuleRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeRuleResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
