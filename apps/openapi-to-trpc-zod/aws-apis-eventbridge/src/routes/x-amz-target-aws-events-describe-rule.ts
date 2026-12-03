import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeRuleRequestSchema, DescribeRuleResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSEventsDescribeRuleRouter = t.router({
  postXAmzTargetAWSEventsDescribeRule: t.procedure
    .input(DescribeRuleRequestSchema)
    .output(DescribeRuleResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
