import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeleteRecommendationPreferencesRequestSchema,
  DeleteRecommendationPreferencesResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComputeOptimizerServiceDeleteRecommendationPreferencesRouter = t.router({
  postXAmzTargetComputeOptimizerServiceDeleteRecommendationPreferences: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteRecommendationPreferencesRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteRecommendationPreferencesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
