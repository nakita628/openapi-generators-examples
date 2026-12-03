import { initTRPC, TRPCError } from '@trpc/server'
import {
  DisassociateFirewallRuleGroupRequestSchema,
  DisassociateFirewallRuleGroupResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53ResolverDisassociateFirewallRuleGroupRouter = t.router({
  postXAmzTargetRoute53ResolverDisassociateFirewallRuleGroup: t.procedure
    .input(DisassociateFirewallRuleGroupRequestSchema)
    .output(DisassociateFirewallRuleGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
