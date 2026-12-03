import { initTRPC, TRPCError } from '@trpc/server'
import {
  AssociateApplicationToEntitlementRequestSchema,
  AssociateApplicationToEntitlementResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetPhotonAdminProxyServiceAssociateApplicationToEntitlementRouter = t.router({
  postXAmzTargetPhotonAdminProxyServiceAssociateApplicationToEntitlement: t.procedure
    .input(AssociateApplicationToEntitlementRequestSchema)
    .output(AssociateApplicationToEntitlementResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
