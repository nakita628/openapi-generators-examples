import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeleteFirewallRuleGroupRequestSchema,
  DeleteFirewallRuleGroupResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53ResolverDeleteFirewallRuleGroupRouter = t.router({
  postXAmzTargetRoute53ResolverDeleteFirewallRuleGroup: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteFirewallRuleGroupRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteFirewallRuleGroupResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
