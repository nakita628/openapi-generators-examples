import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetFirewallRuleGroupAssociationRequestSchema,
  GetFirewallRuleGroupAssociationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53ResolverGetFirewallRuleGroupAssociationRouter = t.router({
  postXAmzTargetRoute53ResolverGetFirewallRuleGroupAssociation: t.procedure
    .input(GetFirewallRuleGroupAssociationRequestSchema)
    .output(GetFirewallRuleGroupAssociationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
