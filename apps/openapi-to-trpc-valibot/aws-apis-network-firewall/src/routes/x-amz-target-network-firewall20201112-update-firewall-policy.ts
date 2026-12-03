import { initTRPC, TRPCError } from '@trpc/server'
import {
  UpdateFirewallPolicyRequestSchema,
  UpdateFirewallPolicyResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetNetworkFirewall20201112UpdateFirewallPolicyRouter = t.router({
  postXAmzTargetNetworkFirewall20201112UpdateFirewallPolicy: t.procedure
    .input(UpdateFirewallPolicyRequestSchema)
    .output(UpdateFirewallPolicyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
