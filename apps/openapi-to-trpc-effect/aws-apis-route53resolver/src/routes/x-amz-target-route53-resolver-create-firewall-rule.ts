import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateFirewallRuleRequestSchema, CreateFirewallRuleResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53ResolverCreateFirewallRuleRouter = t.router({
  postXAmzTargetRoute53ResolverCreateFirewallRule: t.procedure
    .input(Schema.toStandardSchemaV1(CreateFirewallRuleRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateFirewallRuleResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
