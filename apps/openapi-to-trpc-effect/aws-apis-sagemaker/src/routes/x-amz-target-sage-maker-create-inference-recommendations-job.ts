import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateInferenceRecommendationsJobRequestSchema,
  CreateInferenceRecommendationsJobResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerCreateInferenceRecommendationsJobRouter = t.router({
  postXAmzTargetSageMakerCreateInferenceRecommendationsJob: t.procedure
    .input(Schema.toStandardSchemaV1(CreateInferenceRecommendationsJobRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateInferenceRecommendationsJobResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
