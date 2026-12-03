import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  PutFirewallRuleGroupPolicyRequestSchema,
  PutFirewallRuleGroupPolicyResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53ResolverPutFirewallRuleGroupPolicyRouter = t.router({
  postXAmzTargetRoute53ResolverPutFirewallRuleGroupPolicy: t.procedure
    .input(Schema.toStandardSchemaV1(PutFirewallRuleGroupPolicyRequestSchema))
    .output(Schema.toStandardSchemaV1(PutFirewallRuleGroupPolicyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
