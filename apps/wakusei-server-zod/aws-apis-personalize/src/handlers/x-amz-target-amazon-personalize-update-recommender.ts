import { os } from '@orpc/server'
import { UpdateRecommenderRequestSchema, UpdateRecommenderResponseSchema } from '../components'

export const postXAmzTargetAmazonPersonalizeUpdateRecommender = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonPersonalize.UpdateRecommender',
    description: 'Updates the recommender to modify the recommender configuration.',
    successDescription: 'Success',
  })
  .input(UpdateRecommenderRequestSchema)
  .output(UpdateRecommenderResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
