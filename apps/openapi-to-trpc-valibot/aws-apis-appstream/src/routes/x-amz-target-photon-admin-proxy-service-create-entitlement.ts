import { initTRPC, TRPCError } from '@trpc/server'
import { CreateEntitlementRequestSchema, CreateEntitlementResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetPhotonAdminProxyServiceCreateEntitlementRouter = t.router({
  postXAmzTargetPhotonAdminProxyServiceCreateEntitlement: t.procedure
    .input(CreateEntitlementRequestSchema)
    .output(CreateEntitlementResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
