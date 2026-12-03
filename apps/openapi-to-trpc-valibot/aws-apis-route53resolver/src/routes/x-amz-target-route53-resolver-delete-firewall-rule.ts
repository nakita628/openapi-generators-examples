import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteFirewallRuleRequestSchema, DeleteFirewallRuleResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53ResolverDeleteFirewallRuleRouter = t.router({
  postXAmzTargetRoute53ResolverDeleteFirewallRule: t.procedure
    .input(DeleteFirewallRuleRequestSchema)
    .output(DeleteFirewallRuleResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
