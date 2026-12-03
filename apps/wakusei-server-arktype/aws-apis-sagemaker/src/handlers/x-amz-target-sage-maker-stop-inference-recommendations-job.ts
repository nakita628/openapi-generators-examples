import { os } from '@orpc/server'
import { StopInferenceRecommendationsJobRequestSchema } from '../components'

export const postXAmzTargetSageMakerStopInferenceRecommendationsJob = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.StopInferenceRecommendationsJob',
    description: 'Stops an Inference Recommender job.',
    successDescription: 'Success',
  })
  .input(StopInferenceRecommendationsJobRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
