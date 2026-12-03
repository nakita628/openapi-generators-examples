import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  AssociateApplicationToEntitlementRequestSchema,
  AssociateApplicationToEntitlementResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetPhotonAdminProxyServiceAssociateApplicationToEntitlementRouter = t.router({
  postXAmzTargetPhotonAdminProxyServiceAssociateApplicationToEntitlement: t.procedure
    .input(Schema.toStandardSchemaV1(AssociateApplicationToEntitlementRequestSchema))
    .output(Schema.toStandardSchemaV1(AssociateApplicationToEntitlementResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
