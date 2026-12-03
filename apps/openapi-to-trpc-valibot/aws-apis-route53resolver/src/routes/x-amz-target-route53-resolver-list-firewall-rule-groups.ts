import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListFirewallRuleGroupsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53ResolverListFirewallRuleGroupsRouter = t.router({
  postXAmzTargetRoute53ResolverListFirewallRuleGroups: t.procedure
    .input(v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })))
    .output(ListFirewallRuleGroupsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
