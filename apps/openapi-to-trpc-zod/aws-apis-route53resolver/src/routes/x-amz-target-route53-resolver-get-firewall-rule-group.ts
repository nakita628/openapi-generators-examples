import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetFirewallRuleGroupRequestSchema,
  GetFirewallRuleGroupResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53ResolverGetFirewallRuleGroupRouter = t.router({
  postXAmzTargetRoute53ResolverGetFirewallRuleGroup: t.procedure
    .input(GetFirewallRuleGroupRequestSchema)
    .output(GetFirewallRuleGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
