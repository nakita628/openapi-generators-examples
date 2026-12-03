import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  StartSavingsPlansPurchaseRecommendationGenerationRequestSchema,
  StartSavingsPlansPurchaseRecommendationGenerationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSInsightsIndexServiceStartSavingsPlansPurchaseRecommendationGenerationRouter =
  t.router({
    postXAmzTargetAWSInsightsIndexServiceStartSavingsPlansPurchaseRecommendationGeneration:
      t.procedure
        .input(
          Schema.toStandardSchemaV1(StartSavingsPlansPurchaseRecommendationGenerationRequestSchema),
        )
        .output(
          Schema.toStandardSchemaV1(
            StartSavingsPlansPurchaseRecommendationGenerationResponseSchema,
          ),
        )
        .mutation(() => {
          throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
        }),
  })
