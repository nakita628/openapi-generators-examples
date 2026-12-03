import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ListOfferingPromotionsRequestSchema,
  ListOfferingPromotionsResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetDeviceFarm20150623ListOfferingPromotionsRouter = t.router({
  postXAmzTargetDeviceFarm20150623ListOfferingPromotions: t.procedure
    .input(Schema.toStandardSchemaV1(ListOfferingPromotionsRequestSchema))
    .output(Schema.toStandardSchemaV1(ListOfferingPromotionsResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
