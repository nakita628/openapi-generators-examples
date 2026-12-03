import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetReservationPurchaseRecommendationRequestSchema,
  GetReservationPurchaseRecommendationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSInsightsIndexServiceGetReservationPurchaseRecommendationRouter = t.router(
  {
    postXAmzTargetAWSInsightsIndexServiceGetReservationPurchaseRecommendation: t.procedure
      .input(Schema.toStandardSchemaV1(GetReservationPurchaseRecommendationRequestSchema))
      .output(Schema.toStandardSchemaV1(GetReservationPurchaseRecommendationResponseSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  },
)
