import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ListInferenceRecommendationsJobStepsResponseSchema,
  RecommendationJobNameSchema,
  RecommendationJobStatusSchema,
  RecommendationStepTypeSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerListInferenceRecommendationsJobStepsRouter = t.router({
  postXAmzTargetSageMakerListInferenceRecommendationsJobSteps: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        JobName: z.intersection(
          RecommendationJobNameSchema,
          z.any().meta({ description: 'The name for the Inference Recommender job.' }),
        ),
        Status: z
          .intersection(
            RecommendationJobStatusSchema,
            z
              .any()
              .meta({
                description:
                  'A filter to return benchmarks of a specified status. If this field is left empty, then all benchmarks are returned.',
              }),
          )
          .exactOptional(),
        StepType: z
          .intersection(
            RecommendationStepTypeSchema,
            z
              .any()
              .meta({
                description:
                  '<p>A filter to return details about the specified type of subtask.</p> <p> <code>BENCHMARK</code>: Evaluate the performance of your model on different instance types.</p>',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListInferenceRecommendationsJobStepsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
