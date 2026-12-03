import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetEffectiveRecommendationPreferencesRequestSchema,
  GetEffectiveRecommendationPreferencesResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComputeOptimizerServiceGetEffectiveRecommendationPreferencesRouter =
  t.router({
    postXAmzTargetComputeOptimizerServiceGetEffectiveRecommendationPreferences: t.procedure
      .input(Schema.toStandardSchemaV1(GetEffectiveRecommendationPreferencesRequestSchema))
      .output(Schema.toStandardSchemaV1(GetEffectiveRecommendationPreferencesResponseSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
