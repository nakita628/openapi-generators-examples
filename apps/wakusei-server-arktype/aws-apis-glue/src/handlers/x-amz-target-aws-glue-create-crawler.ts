import { os } from '@orpc/server'
import { CreateCrawlerRequestSchema, CreateCrawlerResponseSchema } from '../components'

export const postXAmzTargetAWSGlueCreateCrawler = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.CreateCrawler',
    description:
      'Creates a new crawler with specified targets, role, configuration, and optional schedule. At least one crawl target must be specified, in the <code>s3Targets</code> field, the <code>jdbcTargets</code> field, or the <code>DynamoDBTargets</code> field.',
    successDescription: 'Success',
  })
  .input(CreateCrawlerRequestSchema)
  .output(CreateCrawlerResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
