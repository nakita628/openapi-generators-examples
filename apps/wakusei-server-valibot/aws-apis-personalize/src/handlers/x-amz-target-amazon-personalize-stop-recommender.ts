import { os } from '@orpc/server'
import { StopRecommenderRequestSchema, StopRecommenderResponseSchema } from '../components'

export const postXAmzTargetAmazonPersonalizeStopRecommender = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonPersonalize.StopRecommender',
    description:
      'Stops a recommender that is ACTIVE. Stopping a recommender halts billing and automatic retraining for the recommender.',
    successDescription: 'Success',
  })
  .input(StopRecommenderRequestSchema)
  .output(StopRecommenderResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
