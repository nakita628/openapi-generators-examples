import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetSavingsPlansPurchaseRecommendationRequestSchema,
  GetSavingsPlansPurchaseRecommendationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSInsightsIndexServiceGetSavingsPlansPurchaseRecommendationRouter =
  t.router({
    postXAmzTargetAWSInsightsIndexServiceGetSavingsPlansPurchaseRecommendation: t.procedure
      .input(Schema.toStandardSchemaV1(GetSavingsPlansPurchaseRecommendationRequestSchema))
      .output(Schema.toStandardSchemaV1(GetSavingsPlansPurchaseRecommendationResponseSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
