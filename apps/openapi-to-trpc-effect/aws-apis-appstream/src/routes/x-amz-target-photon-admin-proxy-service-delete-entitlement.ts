import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteEntitlementRequestSchema, DeleteEntitlementResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetPhotonAdminProxyServiceDeleteEntitlementRouter = t.router({
  postXAmzTargetPhotonAdminProxyServiceDeleteEntitlement: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteEntitlementRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteEntitlementResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
