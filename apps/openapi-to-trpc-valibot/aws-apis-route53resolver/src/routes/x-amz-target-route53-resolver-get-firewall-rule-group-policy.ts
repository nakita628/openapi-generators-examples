import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetFirewallRuleGroupPolicyRequestSchema,
  GetFirewallRuleGroupPolicyResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53ResolverGetFirewallRuleGroupPolicyRouter = t.router({
  postXAmzTargetRoute53ResolverGetFirewallRuleGroupPolicy: t.procedure
    .input(GetFirewallRuleGroupPolicyRequestSchema)
    .output(GetFirewallRuleGroupPolicyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
