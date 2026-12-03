import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        JobName: v.intersect([
          RecommendationJobNameSchema,
          v.pipe(v.any(), v.description('The name for the Inference Recommender job.')),
        ]),
        Status: v.optional(
          v.intersect([
            RecommendationJobStatusSchema,
            v.pipe(
              v.any(),
              v.description(
                'A filter to return benchmarks of a specified status. If this field is left empty, then all benchmarks are returned.',
              ),
            ),
          ]),
        ),
        StepType: v.optional(
          v.intersect([
            RecommendationStepTypeSchema,
            v.pipe(
              v.any(),
              v.description(
                '<p>A filter to return details about the specified type of subtask.</p> <p> <code>BENCHMARK</code>: Evaluate the performance of your model on different instance types.</p>',
              ),
            ),
          ]),
        ),
      }),
    )
    .output(ListInferenceRecommendationsJobStepsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
