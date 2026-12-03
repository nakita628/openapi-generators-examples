import { os } from '@orpc/server'
import { DeleteRecommenderRequestSchema } from '../components'

export const postXAmzTargetAmazonPersonalizeDeleteRecommender = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonPersonalize.DeleteRecommender',
    description:
      'Deactivates and removes a recommender. A deleted recommender can no longer be specified in a <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_RS_GetRecommendations.html">GetRecommendations</a> request.',
    successDescription: 'Success',
  })
  .input(DeleteRecommenderRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
