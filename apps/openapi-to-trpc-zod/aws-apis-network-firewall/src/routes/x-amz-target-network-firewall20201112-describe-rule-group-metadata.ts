import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeRuleGroupMetadataRequestSchema,
  DescribeRuleGroupMetadataResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetNetworkFirewall20201112DescribeRuleGroupMetadataRouter = t.router({
  postXAmzTargetNetworkFirewall20201112DescribeRuleGroupMetadata: t.procedure
    .input(DescribeRuleGroupMetadataRequestSchema)
    .output(DescribeRuleGroupMetadataResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
