import { os } from '@orpc/server'
import { DeleteCrawlerRequestSchema, DeleteCrawlerResponseSchema } from '../components'

export const postXAmzTargetAWSGlueDeleteCrawler = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.DeleteCrawler',
    description:
      'Removes a specified crawler from the Glue Data Catalog, unless the crawler state is <code>RUNNING</code>.',
    successDescription: 'Success',
  })
  .input(DeleteCrawlerRequestSchema)
  .output(DeleteCrawlerResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
