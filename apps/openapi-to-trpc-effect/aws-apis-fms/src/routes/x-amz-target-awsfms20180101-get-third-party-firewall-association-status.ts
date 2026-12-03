import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetThirdPartyFirewallAssociationStatusRequestSchema,
  GetThirdPartyFirewallAssociationStatusResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSFMS20180101GetThirdPartyFirewallAssociationStatusRouter = t.router({
  postXAmzTargetAWSFMS20180101GetThirdPartyFirewallAssociationStatus: t.procedure
    .input(Schema.toStandardSchemaV1(GetThirdPartyFirewallAssociationStatusRequestSchema))
    .output(Schema.toStandardSchemaV1(GetThirdPartyFirewallAssociationStatusResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
