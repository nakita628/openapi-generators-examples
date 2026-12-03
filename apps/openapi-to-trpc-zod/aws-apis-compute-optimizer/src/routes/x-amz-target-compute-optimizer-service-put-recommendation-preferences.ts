import { initTRPC, TRPCError } from '@trpc/server'
import {
  PutRecommendationPreferencesRequestSchema,
  PutRecommendationPreferencesResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComputeOptimizerServicePutRecommendationPreferencesRouter = t.router({
  postXAmzTargetComputeOptimizerServicePutRecommendationPreferences: t.procedure
    .input(PutRecommendationPreferencesRequestSchema)
    .output(PutRecommendationPreferencesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
