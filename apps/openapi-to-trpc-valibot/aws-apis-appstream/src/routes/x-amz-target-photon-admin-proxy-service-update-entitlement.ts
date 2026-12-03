import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateEntitlementRequestSchema, UpdateEntitlementResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetPhotonAdminProxyServiceUpdateEntitlementRouter = t.router({
  postXAmzTargetPhotonAdminProxyServiceUpdateEntitlement: t.procedure
    .input(UpdateEntitlementRequestSchema)
    .output(UpdateEntitlementResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
