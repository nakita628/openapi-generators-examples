import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListFirewallRuleGroupsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53ResolverListFirewallRuleGroupsRouter = t.router({
  postXAmzTargetRoute53ResolverListFirewallRuleGroups: t.procedure
    .input(
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    )
    .output(ListFirewallRuleGroupsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
