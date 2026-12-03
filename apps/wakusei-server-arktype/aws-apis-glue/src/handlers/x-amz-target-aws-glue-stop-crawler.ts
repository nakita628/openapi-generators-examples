import { os } from '@orpc/server'
import { StopCrawlerRequestSchema, StopCrawlerResponseSchema } from '../components'

export const postXAmzTargetAWSGlueStopCrawler = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.StopCrawler',
    description: 'If the specified crawler is running, stops the crawl.',
    successDescription: 'Success',
  })
  .input(StopCrawlerRequestSchema)
  .output(StopCrawlerResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
