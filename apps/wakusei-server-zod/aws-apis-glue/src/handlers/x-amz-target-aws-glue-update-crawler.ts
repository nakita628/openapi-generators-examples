import { os } from '@orpc/server'
import { UpdateCrawlerRequestSchema, UpdateCrawlerResponseSchema } from '../components'

export const postXAmzTargetAWSGlueUpdateCrawler = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.UpdateCrawler',
    description:
      'Updates a crawler. If a crawler is running, you must stop it using <code>StopCrawler</code> before updating it.',
    successDescription: 'Success',
  })
  .input(UpdateCrawlerRequestSchema)
  .output(UpdateCrawlerResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
