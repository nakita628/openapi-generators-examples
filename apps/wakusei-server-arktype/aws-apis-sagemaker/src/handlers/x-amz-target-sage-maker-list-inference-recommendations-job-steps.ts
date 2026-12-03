import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      JobName: type(RecommendationJobNameSchema).and(
        type('unknown').describe('The name for the Inference Recommender job.'),
      ),
      'Status?': type(RecommendationJobStatusSchema).and(
        type('unknown').describe(
          'A filter to return benchmarks of a specified status. If this field is left empty, then all benchmarks are returned.',
        ),
      ),
      'StepType?': type(RecommendationStepTypeSchema).and(
        type('unknown').describe(
          '<p>A filter to return details about the specified type of subtask.</p> <p> <code>BENCHMARK</code>: Evaluate the performance of your model on different instance types.</p>',
        ),
      ),
    }),
  )
  .output(ListInferenceRecommendationsJobStepsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
