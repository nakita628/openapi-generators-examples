import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeInferenceRecommendationsJobRequestSchema,
  DescribeInferenceRecommendationsJobResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDescribeInferenceRecommendationsJobRouter = t.router({
  postXAmzTargetSageMakerDescribeInferenceRecommendationsJob: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeInferenceRecommendationsJobRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeInferenceRecommendationsJobResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
