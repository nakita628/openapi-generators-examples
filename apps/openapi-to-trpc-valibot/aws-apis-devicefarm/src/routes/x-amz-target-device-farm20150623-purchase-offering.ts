import { initTRPC, TRPCError } from '@trpc/server'
import { PurchaseOfferingRequestSchema, PurchaseOfferingResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDeviceFarm20150623PurchaseOfferingRouter = t.router({
  postXAmzTargetDeviceFarm20150623PurchaseOffering: t.procedure
    .input(PurchaseOfferingRequestSchema)
    .output(PurchaseOfferingResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
