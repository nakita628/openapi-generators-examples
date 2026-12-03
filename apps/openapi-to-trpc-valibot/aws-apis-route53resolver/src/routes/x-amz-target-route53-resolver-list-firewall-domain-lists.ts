import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListFirewallDomainListsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53ResolverListFirewallDomainListsRouter = t.router({
  postXAmzTargetRoute53ResolverListFirewallDomainLists: t.procedure
    .input(v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })))
    .output(ListFirewallDomainListsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
