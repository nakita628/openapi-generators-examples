import { os } from '@orpc/server'
import { type } from 'arktype'
import { CrawlerNameListSchema, GetCrawlerMetricsResponseSchema } from '../components'

export const postXAmzTargetAWSGlueGetCrawlerMetrics = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.GetCrawlerMetrics',
    description: 'Retrieves metrics about specified crawlers.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      'CrawlerNameList?': type(CrawlerNameListSchema).and(
        type('unknown').describe(
          'A list of the names of crawlers about which to retrieve metrics.',
        ),
      ),
    }),
  )
  .output(GetCrawlerMetricsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
