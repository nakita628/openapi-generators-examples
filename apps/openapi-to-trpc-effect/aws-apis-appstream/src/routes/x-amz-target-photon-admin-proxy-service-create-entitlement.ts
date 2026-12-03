import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateEntitlementRequestSchema, CreateEntitlementResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetPhotonAdminProxyServiceCreateEntitlementRouter = t.router({
  postXAmzTargetPhotonAdminProxyServiceCreateEntitlement: t.procedure
    .input(Schema.toStandardSchemaV1(CreateEntitlementRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateEntitlementResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
