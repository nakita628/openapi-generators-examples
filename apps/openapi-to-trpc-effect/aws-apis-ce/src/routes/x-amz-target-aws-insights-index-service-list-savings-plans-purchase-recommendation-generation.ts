import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ListSavingsPlansPurchaseRecommendationGenerationRequestSchema,
  ListSavingsPlansPurchaseRecommendationGenerationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSInsightsIndexServiceListSavingsPlansPurchaseRecommendationGenerationRouter =
  t.router({
    postXAmzTargetAWSInsightsIndexServiceListSavingsPlansPurchaseRecommendationGeneration:
      t.procedure
        .input(
          Schema.toStandardSchemaV1(ListSavingsPlansPurchaseRecommendationGenerationRequestSchema),
        )
        .output(
          Schema.toStandardSchemaV1(ListSavingsPlansPurchaseRecommendationGenerationResponseSchema),
        )
        .mutation(() => {
          throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
        }),
  })
