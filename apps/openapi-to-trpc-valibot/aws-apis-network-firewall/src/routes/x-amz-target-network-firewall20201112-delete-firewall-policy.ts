import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeleteFirewallPolicyRequestSchema,
  DeleteFirewallPolicyResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetNetworkFirewall20201112DeleteFirewallPolicyRouter = t.router({
  postXAmzTargetNetworkFirewall20201112DeleteFirewallPolicy: t.procedure
    .input(DeleteFirewallPolicyRequestSchema)
    .output(DeleteFirewallPolicyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
