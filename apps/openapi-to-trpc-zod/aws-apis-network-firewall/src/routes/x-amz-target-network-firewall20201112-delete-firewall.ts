import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteFirewallRequestSchema, DeleteFirewallResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetNetworkFirewall20201112DeleteFirewallRouter = t.router({
  postXAmzTargetNetworkFirewall20201112DeleteFirewall: t.procedure
    .input(DeleteFirewallRequestSchema)
    .output(DeleteFirewallResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
