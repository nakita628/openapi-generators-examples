import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteFirewallRequestSchema, DeleteFirewallResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetNetworkFirewall20201112DeleteFirewallRouter = t.router({
  postXAmzTargetNetworkFirewall20201112DeleteFirewall: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteFirewallRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteFirewallResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
