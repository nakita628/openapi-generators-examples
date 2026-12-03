import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DisassociateThirdPartyFirewallRequestSchema,
  DisassociateThirdPartyFirewallResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSFMS20180101DisassociateThirdPartyFirewallRouter = t.router({
  postXAmzTargetAWSFMS20180101DisassociateThirdPartyFirewall: t.procedure
    .input(Schema.toStandardSchemaV1(DisassociateThirdPartyFirewallRequestSchema))
    .output(Schema.toStandardSchemaV1(DisassociateThirdPartyFirewallResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
