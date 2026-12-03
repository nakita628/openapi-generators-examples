import { os } from '@orpc/server'
import { BatchGetCrawlersRequestSchema, BatchGetCrawlersResponseSchema } from '../components'

export const postXAmzTargetAWSGlueBatchGetCrawlers = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.BatchGetCrawlers',
    description:
      'Returns a list of resource metadata for a given list of crawler names. After calling the <code>ListCrawlers</code> operation, you can call this operation to access the data to which you have been granted permissions. This operation supports all IAM permissions, including permission conditions that uses tags.',
    successDescription: 'Success',
  })
  .input(BatchGetCrawlersRequestSchema)
  .output(BatchGetCrawlersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
