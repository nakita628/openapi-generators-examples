import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UpdateFirewallPolicyRequestSchema,
  UpdateFirewallPolicyResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetNetworkFirewall20201112UpdateFirewallPolicyRouter = t.router({
  postXAmzTargetNetworkFirewall20201112UpdateFirewallPolicy: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateFirewallPolicyRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateFirewallPolicyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
