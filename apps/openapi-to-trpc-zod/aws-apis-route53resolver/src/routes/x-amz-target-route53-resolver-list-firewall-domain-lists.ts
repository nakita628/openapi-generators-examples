import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListFirewallDomainListsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53ResolverListFirewallDomainListsRouter = t.router({
  postXAmzTargetRoute53ResolverListFirewallDomainLists: t.procedure
    .input(
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    )
    .output(ListFirewallDomainListsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
