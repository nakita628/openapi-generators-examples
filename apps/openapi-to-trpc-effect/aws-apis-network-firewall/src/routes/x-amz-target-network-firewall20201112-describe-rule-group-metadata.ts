import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeRuleGroupMetadataRequestSchema,
  DescribeRuleGroupMetadataResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetNetworkFirewall20201112DescribeRuleGroupMetadataRouter = t.router({
  postXAmzTargetNetworkFirewall20201112DescribeRuleGroupMetadata: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeRuleGroupMetadataRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeRuleGroupMetadataResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
