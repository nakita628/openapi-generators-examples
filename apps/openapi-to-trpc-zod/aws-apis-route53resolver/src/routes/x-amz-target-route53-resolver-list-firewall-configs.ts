import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListFirewallConfigsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53ResolverListFirewallConfigsRouter = t.router({
  postXAmzTargetRoute53ResolverListFirewallConfigs: t.procedure
    .input(
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    )
    .output(ListFirewallConfigsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
