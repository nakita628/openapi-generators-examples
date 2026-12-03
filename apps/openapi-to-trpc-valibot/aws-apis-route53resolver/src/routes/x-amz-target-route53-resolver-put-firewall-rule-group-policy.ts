import { initTRPC, TRPCError } from '@trpc/server'
import {
  PutFirewallRuleGroupPolicyRequestSchema,
  PutFirewallRuleGroupPolicyResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53ResolverPutFirewallRuleGroupPolicyRouter = t.router({
  postXAmzTargetRoute53ResolverPutFirewallRuleGroupPolicy: t.procedure
    .input(PutFirewallRuleGroupPolicyRequestSchema)
    .output(PutFirewallRuleGroupPolicyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
