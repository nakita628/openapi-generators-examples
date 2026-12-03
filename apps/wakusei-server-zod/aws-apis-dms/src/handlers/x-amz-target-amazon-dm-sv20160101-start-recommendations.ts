import { os } from '@orpc/server'
import { StartRecommendationsRequestSchema } from '../components'

export const postXAmzTargetAmazonDMSv20160101StartRecommendations = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonDMSv20160101.StartRecommendations',
    description:
      '<p>Starts the analysis of your source database to provide recommendations of target engines.</p> <p>You can create recommendations for multiple source databases using <a href="https://docs.aws.amazon.com/dms/latest/APIReference/API_BatchStartRecommendations.html">BatchStartRecommendations</a>.</p>',
    successDescription: 'Success',
  })
  .input(StartRecommendationsRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
