import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateFirewallRuleRequestSchema, UpdateFirewallRuleResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53ResolverUpdateFirewallRuleRouter = t.router({
  postXAmzTargetRoute53ResolverUpdateFirewallRule: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateFirewallRuleRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateFirewallRuleResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
