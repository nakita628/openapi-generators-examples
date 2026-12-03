import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UpdateFirewallDeleteProtectionRequestSchema,
  UpdateFirewallDeleteProtectionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetNetworkFirewall20201112UpdateFirewallDeleteProtectionRouter = t.router({
  postXAmzTargetNetworkFirewall20201112UpdateFirewallDeleteProtection: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateFirewallDeleteProtectionRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateFirewallDeleteProtectionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
