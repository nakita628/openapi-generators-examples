import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PurchaseOfferingRequestSchema, PurchaseOfferingResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDeviceFarm20150623PurchaseOfferingRouter = t.router({
  postXAmzTargetDeviceFarm20150623PurchaseOffering: t.procedure
    .input(Schema.toStandardSchemaV1(PurchaseOfferingRequestSchema))
    .output(Schema.toStandardSchemaV1(PurchaseOfferingResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
