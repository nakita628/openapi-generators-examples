import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateEntitlementRequestSchema, UpdateEntitlementResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetPhotonAdminProxyServiceUpdateEntitlementRouter = t.router({
  postXAmzTargetPhotonAdminProxyServiceUpdateEntitlement: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateEntitlementRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateEntitlementResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
