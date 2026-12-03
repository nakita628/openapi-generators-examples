import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DisassociateFirewallRuleGroupRequestSchema,
  DisassociateFirewallRuleGroupResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53ResolverDisassociateFirewallRuleGroupRouter = t.router({
  postXAmzTargetRoute53ResolverDisassociateFirewallRuleGroup: t.procedure
    .input(Schema.toStandardSchemaV1(DisassociateFirewallRuleGroupRequestSchema))
    .output(Schema.toStandardSchemaV1(DisassociateFirewallRuleGroupResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
