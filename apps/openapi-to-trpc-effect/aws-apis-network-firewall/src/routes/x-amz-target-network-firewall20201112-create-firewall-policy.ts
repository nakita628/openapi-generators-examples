import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateFirewallPolicyRequestSchema,
  CreateFirewallPolicyResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetNetworkFirewall20201112CreateFirewallPolicyRouter = t.router({
  postXAmzTargetNetworkFirewall20201112CreateFirewallPolicy: t.procedure
    .input(Schema.toStandardSchemaV1(CreateFirewallPolicyRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateFirewallPolicyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
