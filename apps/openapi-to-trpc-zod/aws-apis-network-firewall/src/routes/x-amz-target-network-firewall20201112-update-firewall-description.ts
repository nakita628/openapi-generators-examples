import { initTRPC, TRPCError } from '@trpc/server'
import {
  UpdateFirewallDescriptionRequestSchema,
  UpdateFirewallDescriptionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetNetworkFirewall20201112UpdateFirewallDescriptionRouter = t.router({
  postXAmzTargetNetworkFirewall20201112UpdateFirewallDescription: t.procedure
    .input(UpdateFirewallDescriptionRequestSchema)
    .output(UpdateFirewallDescriptionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
