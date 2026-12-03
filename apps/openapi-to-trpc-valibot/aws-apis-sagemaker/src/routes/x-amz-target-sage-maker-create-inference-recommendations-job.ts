import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateInferenceRecommendationsJobRequestSchema,
  CreateInferenceRecommendationsJobResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerCreateInferenceRecommendationsJobRouter = t.router({
  postXAmzTargetSageMakerCreateInferenceRecommendationsJob: t.procedure
    .input(CreateInferenceRecommendationsJobRequestSchema)
    .output(CreateInferenceRecommendationsJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
