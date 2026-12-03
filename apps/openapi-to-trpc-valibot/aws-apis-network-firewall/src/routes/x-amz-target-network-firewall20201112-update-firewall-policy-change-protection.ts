import { initTRPC, TRPCError } from '@trpc/server'
import {
  UpdateFirewallPolicyChangeProtectionRequestSchema,
  UpdateFirewallPolicyChangeProtectionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetNetworkFirewall20201112UpdateFirewallPolicyChangeProtectionRouter = t.router(
  {
    postXAmzTargetNetworkFirewall20201112UpdateFirewallPolicyChangeProtection: t.procedure
      .input(UpdateFirewallPolicyChangeProtectionRequestSchema)
      .output(UpdateFirewallPolicyChangeProtectionResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  },
)
