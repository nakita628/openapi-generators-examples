import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeRuleGroupRequestSchema, DescribeRuleGroupResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetNetworkFirewall20201112DescribeRuleGroupRouter = t.router({
  postXAmzTargetNetworkFirewall20201112DescribeRuleGroup: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeRuleGroupRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeRuleGroupResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
