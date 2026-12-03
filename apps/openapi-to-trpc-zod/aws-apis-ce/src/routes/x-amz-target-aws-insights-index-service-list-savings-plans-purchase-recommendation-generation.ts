import { initTRPC, TRPCError } from '@trpc/server'
import {
  ListSavingsPlansPurchaseRecommendationGenerationRequestSchema,
  ListSavingsPlansPurchaseRecommendationGenerationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSInsightsIndexServiceListSavingsPlansPurchaseRecommendationGenerationRouter =
  t.router({
    postXAmzTargetAWSInsightsIndexServiceListSavingsPlansPurchaseRecommendationGeneration:
      t.procedure
        .input(ListSavingsPlansPurchaseRecommendationGenerationRequestSchema)
        .output(ListSavingsPlansPurchaseRecommendationGenerationResponseSchema)
        .mutation(() => {
          throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
        }),
  })
