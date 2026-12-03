import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UpdateFirewallPolicyChangeProtectionRequestSchema,
  UpdateFirewallPolicyChangeProtectionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetNetworkFirewall20201112UpdateFirewallPolicyChangeProtectionRouter = t.router(
  {
    postXAmzTargetNetworkFirewall20201112UpdateFirewallPolicyChangeProtection: t.procedure
      .input(Schema.toStandardSchemaV1(UpdateFirewallPolicyChangeProtectionRequestSchema))
      .output(Schema.toStandardSchemaV1(UpdateFirewallPolicyChangeProtectionResponseSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  },
)
