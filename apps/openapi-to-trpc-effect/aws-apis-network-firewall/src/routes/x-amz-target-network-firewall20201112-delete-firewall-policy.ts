import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeleteFirewallPolicyRequestSchema,
  DeleteFirewallPolicyResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetNetworkFirewall20201112DeleteFirewallPolicyRouter = t.router({
  postXAmzTargetNetworkFirewall20201112DeleteFirewallPolicy: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteFirewallPolicyRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteFirewallPolicyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
