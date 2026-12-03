import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateFirewallRuleGroupRequestSchema,
  CreateFirewallRuleGroupResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53ResolverCreateFirewallRuleGroupRouter = t.router({
  postXAmzTargetRoute53ResolverCreateFirewallRuleGroup: t.procedure
    .input(CreateFirewallRuleGroupRequestSchema)
    .output(CreateFirewallRuleGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
