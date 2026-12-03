import { os } from '@orpc/server'
import { StartCrawlerRequestSchema, StartCrawlerResponseSchema } from '../components'

export const postXAmzTargetAWSGlueStartCrawler = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.StartCrawler',
    description:
      'Starts a crawl using the specified crawler, regardless of what is scheduled. If the crawler is already running, returns a <a href="https://docs.aws.amazon.com/glue/latest/dg/aws-glue-api-exceptions.html#aws-glue-api-exceptions-CrawlerRunningException">CrawlerRunningException</a>.',
    successDescription: 'Success',
  })
  .input(StartCrawlerRequestSchema)
  .output(StartCrawlerResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
