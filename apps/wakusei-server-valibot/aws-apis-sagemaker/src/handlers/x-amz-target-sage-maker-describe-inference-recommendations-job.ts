import { os } from '@orpc/server'
import {
  DescribeInferenceRecommendationsJobRequestSchema,
  DescribeInferenceRecommendationsJobResponseSchema,
} from '../components'

export const postXAmzTargetSageMakerDescribeInferenceRecommendationsJob = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.DescribeInferenceRecommendationsJob',
    description:
      'Provides the results of the Inference Recommender job. One or more recommendation jobs are returned.',
    successDescription: 'Success',
  })
  .input(DescribeInferenceRecommendationsJobRequestSchema)
  .output(DescribeInferenceRecommendationsJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
