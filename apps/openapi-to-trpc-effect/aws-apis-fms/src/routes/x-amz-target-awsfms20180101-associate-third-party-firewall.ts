import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  AssociateThirdPartyFirewallRequestSchema,
  AssociateThirdPartyFirewallResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSFMS20180101AssociateThirdPartyFirewallRouter = t.router({
  postXAmzTargetAWSFMS20180101AssociateThirdPartyFirewall: t.procedure
    .input(Schema.toStandardSchemaV1(AssociateThirdPartyFirewallRequestSchema))
    .output(Schema.toStandardSchemaV1(AssociateThirdPartyFirewallResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
