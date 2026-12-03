import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetSavingsPlansPurchaseRecommendationRequestSchema,
  GetSavingsPlansPurchaseRecommendationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSInsightsIndexServiceGetSavingsPlansPurchaseRecommendationRouter =
  t.router({
    postXAmzTargetAWSInsightsIndexServiceGetSavingsPlansPurchaseRecommendation: t.procedure
      .input(GetSavingsPlansPurchaseRecommendationRequestSchema)
      .output(GetSavingsPlansPurchaseRecommendationResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
