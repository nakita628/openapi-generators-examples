import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UpdateFirewallRuleGroupAssociationRequestSchema,
  UpdateFirewallRuleGroupAssociationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53ResolverUpdateFirewallRuleGroupAssociationRouter = t.router({
  postXAmzTargetRoute53ResolverUpdateFirewallRuleGroupAssociation: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateFirewallRuleGroupAssociationRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateFirewallRuleGroupAssociationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
