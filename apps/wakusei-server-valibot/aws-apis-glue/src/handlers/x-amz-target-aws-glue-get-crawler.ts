import { os } from '@orpc/server'
import { GetCrawlerRequestSchema, GetCrawlerResponseSchema } from '../components'

export const postXAmzTargetAWSGlueGetCrawler = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.GetCrawler',
    description: 'Retrieves metadata for a specified crawler.',
    successDescription: 'Success',
  })
  .input(GetCrawlerRequestSchema)
  .output(GetCrawlerResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
