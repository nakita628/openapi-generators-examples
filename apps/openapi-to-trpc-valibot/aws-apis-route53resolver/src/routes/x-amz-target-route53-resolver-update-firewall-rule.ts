import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateFirewallRuleRequestSchema, UpdateFirewallRuleResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53ResolverUpdateFirewallRuleRouter = t.router({
  postXAmzTargetRoute53ResolverUpdateFirewallRule: t.procedure
    .input(UpdateFirewallRuleRequestSchema)
    .output(UpdateFirewallRuleResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
