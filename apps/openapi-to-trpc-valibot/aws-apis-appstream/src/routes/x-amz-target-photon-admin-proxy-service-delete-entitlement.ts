import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteEntitlementRequestSchema, DeleteEntitlementResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetPhotonAdminProxyServiceDeleteEntitlementRouter = t.router({
  postXAmzTargetPhotonAdminProxyServiceDeleteEntitlement: t.procedure
    .input(DeleteEntitlementRequestSchema)
    .output(DeleteEntitlementResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
