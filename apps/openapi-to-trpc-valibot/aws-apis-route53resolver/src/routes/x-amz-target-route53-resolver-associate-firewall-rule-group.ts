import { initTRPC, TRPCError } from '@trpc/server'
import {
  AssociateFirewallRuleGroupRequestSchema,
  AssociateFirewallRuleGroupResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53ResolverAssociateFirewallRuleGroupRouter = t.router({
  postXAmzTargetRoute53ResolverAssociateFirewallRuleGroup: t.procedure
    .input(AssociateFirewallRuleGroupRequestSchema)
    .output(AssociateFirewallRuleGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
