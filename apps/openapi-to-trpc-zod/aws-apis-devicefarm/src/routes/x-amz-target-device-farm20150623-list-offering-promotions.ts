import { initTRPC, TRPCError } from '@trpc/server'
import {
  ListOfferingPromotionsRequestSchema,
  ListOfferingPromotionsResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetDeviceFarm20150623ListOfferingPromotionsRouter = t.router({
  postXAmzTargetDeviceFarm20150623ListOfferingPromotions: t.procedure
    .input(ListOfferingPromotionsRequestSchema)
    .output(ListOfferingPromotionsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
