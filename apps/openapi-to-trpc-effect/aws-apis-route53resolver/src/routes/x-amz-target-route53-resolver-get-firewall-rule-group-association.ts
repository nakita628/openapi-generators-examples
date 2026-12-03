import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetFirewallRuleGroupAssociationRequestSchema,
  GetFirewallRuleGroupAssociationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53ResolverGetFirewallRuleGroupAssociationRouter = t.router({
  postXAmzTargetRoute53ResolverGetFirewallRuleGroupAssociation: t.procedure
    .input(Schema.toStandardSchemaV1(GetFirewallRuleGroupAssociationRequestSchema))
    .output(Schema.toStandardSchemaV1(GetFirewallRuleGroupAssociationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
