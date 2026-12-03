import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteFirewallRuleRequestSchema, DeleteFirewallRuleResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53ResolverDeleteFirewallRuleRouter = t.router({
  postXAmzTargetRoute53ResolverDeleteFirewallRule: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteFirewallRuleRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteFirewallRuleResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
