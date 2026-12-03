import { os } from '@orpc/server'
import { StartRecommenderRequestSchema, StartRecommenderResponseSchema } from '../components'

export const postXAmzTargetAmazonPersonalizeStartRecommender = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonPersonalize.StartRecommender',
    description:
      'Starts a recommender that is INACTIVE. Starting a recommender does not create any new models, but resumes billing and automatic retraining for the recommender.',
    successDescription: 'Success',
  })
  .input(StartRecommenderRequestSchema)
  .output(StartRecommenderResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
