import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeFirewallPolicyRequestSchema,
  DescribeFirewallPolicyResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetNetworkFirewall20201112DescribeFirewallPolicyRouter = t.router({
  postXAmzTargetNetworkFirewall20201112DescribeFirewallPolicy: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeFirewallPolicyRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeFirewallPolicyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
