import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  ListInferenceRecommendationsJobStepsResponseSchema,
  RecommendationJobNameSchema,
  RecommendationJobStatusSchema,
  RecommendationStepTypeSchema,
} from '../components'

export const postXAmzTargetSageMakerListInferenceRecommendationsJobSteps = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.ListInferenceRecommendationsJobSteps',
    description:
      '<p>Returns a list of the subtasks for an Inference Recommender job.</p> <p>The supported subtasks are benchmarks, which evaluate the performance of your model on different instance types.</p>',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
