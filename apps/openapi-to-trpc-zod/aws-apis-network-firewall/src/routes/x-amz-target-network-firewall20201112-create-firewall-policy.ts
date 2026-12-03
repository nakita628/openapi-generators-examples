import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateFirewallPolicyRequestSchema,
  CreateFirewallPolicyResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetNetworkFirewall20201112CreateFirewallPolicyRouter = t.router({
  postXAmzTargetNetworkFirewall20201112CreateFirewallPolicy: t.procedure
    .input(CreateFirewallPolicyRequestSchema)
    .output(CreateFirewallPolicyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
