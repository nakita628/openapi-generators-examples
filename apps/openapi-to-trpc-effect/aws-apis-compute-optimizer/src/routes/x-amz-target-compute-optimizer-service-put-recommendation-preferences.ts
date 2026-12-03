import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  PutRecommendationPreferencesRequestSchema,
  PutRecommendationPreferencesResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComputeOptimizerServicePutRecommendationPreferencesRouter = t.router({
  postXAmzTargetComputeOptimizerServicePutRecommendationPreferences: t.procedure
    .input(Schema.toStandardSchemaV1(PutRecommendationPreferencesRequestSchema))
    .output(Schema.toStandardSchemaV1(PutRecommendationPreferencesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
