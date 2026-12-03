import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { StopInferenceRecommendationsJobRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerStopInferenceRecommendationsJobRouter = t.router({
  postXAmzTargetSageMakerStopInferenceRecommendationsJob: t.procedure
    .input(Schema.toStandardSchemaV1(StopInferenceRecommendationsJobRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
