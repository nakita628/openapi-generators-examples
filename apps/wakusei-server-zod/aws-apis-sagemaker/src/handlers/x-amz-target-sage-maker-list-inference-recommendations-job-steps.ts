import { os } from '@orpc/server'
import * as z from 'zod'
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
