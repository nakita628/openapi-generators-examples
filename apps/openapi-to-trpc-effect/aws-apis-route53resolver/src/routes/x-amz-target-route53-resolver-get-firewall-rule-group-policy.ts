import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetFirewallRuleGroupPolicyRequestSchema,
  GetFirewallRuleGroupPolicyResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53ResolverGetFirewallRuleGroupPolicyRouter = t.router({
  postXAmzTargetRoute53ResolverGetFirewallRuleGroupPolicy: t.procedure
    .input(Schema.toStandardSchemaV1(GetFirewallRuleGroupPolicyRequestSchema))
    .output(Schema.toStandardSchemaV1(GetFirewallRuleGroupPolicyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
