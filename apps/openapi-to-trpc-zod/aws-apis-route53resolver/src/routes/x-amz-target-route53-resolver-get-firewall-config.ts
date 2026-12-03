import { initTRPC, TRPCError } from '@trpc/server'
import { GetFirewallConfigRequestSchema, GetFirewallConfigResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53ResolverGetFirewallConfigRouter = t.router({
  postXAmzTargetRoute53ResolverGetFirewallConfig: t.procedure
    .input(GetFirewallConfigRequestSchema)
    .output(GetFirewallConfigResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
