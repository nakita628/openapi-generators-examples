import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UpdateFirewallDescriptionRequestSchema,
  UpdateFirewallDescriptionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetNetworkFirewall20201112UpdateFirewallDescriptionRouter = t.router({
  postXAmzTargetNetworkFirewall20201112UpdateFirewallDescription: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateFirewallDescriptionRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateFirewallDescriptionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
