import { os } from '@orpc/server'
import {
  CreateInferenceRecommendationsJobRequestSchema,
  CreateInferenceRecommendationsJobResponseSchema,
} from '../components'

export const postXAmzTargetSageMakerCreateInferenceRecommendationsJob = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.CreateInferenceRecommendationsJob',
    description:
      'Starts a recommendation job. You can create either an instance recommendation or load test job.',
    successDescription: 'Success',
  })
  .input(CreateInferenceRecommendationsJobRequestSchema)
  .output(CreateInferenceRecommendationsJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
