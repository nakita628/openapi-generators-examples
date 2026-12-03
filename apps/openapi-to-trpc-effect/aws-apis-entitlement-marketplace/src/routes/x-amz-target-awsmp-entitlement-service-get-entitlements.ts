import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetEntitlementsRequestSchema, GetEntitlementsResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSMPEntitlementServiceGetEntitlementsRouter = t.router({
  postXAmzTargetAWSMPEntitlementServiceGetEntitlements: t.procedure
    .input(Schema.toStandardSchemaV1(GetEntitlementsRequestSchema))
    .output(Schema.toStandardSchemaV1(GetEntitlementsResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
