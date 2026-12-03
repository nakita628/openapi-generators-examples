import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeRuleGroupRequestSchema, DescribeRuleGroupResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetNetworkFirewall20201112DescribeRuleGroupRouter = t.router({
  postXAmzTargetNetworkFirewall20201112DescribeRuleGroup: t.procedure
    .input(DescribeRuleGroupRequestSchema)
    .output(DescribeRuleGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
