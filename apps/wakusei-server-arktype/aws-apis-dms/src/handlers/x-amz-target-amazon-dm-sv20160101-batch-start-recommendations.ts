import { os } from '@orpc/server'
import {
  BatchStartRecommendationsRequestSchema,
  BatchStartRecommendationsResponseSchema,
} from '../components'

export const postXAmzTargetAmazonDMSv20160101BatchStartRecommendations = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonDMSv20160101.BatchStartRecommendations',
    description:
      '<p>Starts the analysis of up to 20 source databases to recommend target engines for each source database. This is a batch version of <a href="https://docs.aws.amazon.com/dms/latest/APIReference/API_StartRecommendations.html">StartRecommendations</a>.</p> <p>The result of analysis of each source database is reported individually in the response. Because the batch request can result in a combination of successful and unsuccessful actions, you should check for batch errors even when the call returns an HTTP status code of <code>200</code>.</p>',
    successDescription: 'Success',
  })
  .input(BatchStartRecommendationsRequestSchema)
  .output(BatchStartRecommendationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
