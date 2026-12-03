import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  AssociateFirewallRuleGroupRequestSchema,
  AssociateFirewallRuleGroupResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53ResolverAssociateFirewallRuleGroupRouter = t.router({
  postXAmzTargetRoute53ResolverAssociateFirewallRuleGroup: t.procedure
    .input(Schema.toStandardSchemaV1(AssociateFirewallRuleGroupRequestSchema))
    .output(Schema.toStandardSchemaV1(AssociateFirewallRuleGroupResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
