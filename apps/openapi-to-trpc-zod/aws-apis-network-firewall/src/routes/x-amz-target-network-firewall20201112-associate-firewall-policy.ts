import { initTRPC, TRPCError } from '@trpc/server'
import {
  AssociateFirewallPolicyRequestSchema,
  AssociateFirewallPolicyResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetNetworkFirewall20201112AssociateFirewallPolicyRouter = t.router({
  postXAmzTargetNetworkFirewall20201112AssociateFirewallPolicy: t.procedure
    .input(AssociateFirewallPolicyRequestSchema)
    .output(AssociateFirewallPolicyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
