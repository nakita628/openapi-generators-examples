import { initTRPC, TRPCError } from '@trpc/server'
import { CreateFirewallRuleRequestSchema, CreateFirewallRuleResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53ResolverCreateFirewallRuleRouter = t.router({
  postXAmzTargetRoute53ResolverCreateFirewallRule: t.procedure
    .input(CreateFirewallRuleRequestSchema)
    .output(CreateFirewallRuleResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
