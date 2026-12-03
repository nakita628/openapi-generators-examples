import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetFirewallRuleGroupRequestSchema,
  GetFirewallRuleGroupResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53ResolverGetFirewallRuleGroupRouter = t.router({
  postXAmzTargetRoute53ResolverGetFirewallRuleGroup: t.procedure
    .input(Schema.toStandardSchemaV1(GetFirewallRuleGroupRequestSchema))
    .output(Schema.toStandardSchemaV1(GetFirewallRuleGroupResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
