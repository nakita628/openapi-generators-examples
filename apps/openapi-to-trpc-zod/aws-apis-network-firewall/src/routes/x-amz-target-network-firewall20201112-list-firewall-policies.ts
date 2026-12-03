import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListFirewallPoliciesResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetNetworkFirewall20201112ListFirewallPoliciesRouter = t.router({
  postXAmzTargetNetworkFirewall20201112ListFirewallPolicies: t.procedure
    .input(
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    )
    .output(ListFirewallPoliciesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
