import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  AssociateFirewallPolicyRequestSchema,
  AssociateFirewallPolicyResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetNetworkFirewall20201112AssociateFirewallPolicyRouter = t.router({
  postXAmzTargetNetworkFirewall20201112AssociateFirewallPolicy: t.procedure
    .input(Schema.toStandardSchemaV1(AssociateFirewallPolicyRequestSchema))
    .output(Schema.toStandardSchemaV1(AssociateFirewallPolicyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
