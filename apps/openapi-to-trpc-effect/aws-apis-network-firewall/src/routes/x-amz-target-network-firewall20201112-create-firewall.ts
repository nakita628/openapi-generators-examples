import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateFirewallRequestSchema, CreateFirewallResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetNetworkFirewall20201112CreateFirewallRouter = t.router({
  postXAmzTargetNetworkFirewall20201112CreateFirewall: t.procedure
    .input(Schema.toStandardSchemaV1(CreateFirewallRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateFirewallResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
