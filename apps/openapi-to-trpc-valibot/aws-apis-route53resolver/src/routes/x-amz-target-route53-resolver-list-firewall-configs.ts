import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListFirewallConfigsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53ResolverListFirewallConfigsRouter = t.router({
  postXAmzTargetRoute53ResolverListFirewallConfigs: t.procedure
    .input(v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })))
    .output(ListFirewallConfigsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
