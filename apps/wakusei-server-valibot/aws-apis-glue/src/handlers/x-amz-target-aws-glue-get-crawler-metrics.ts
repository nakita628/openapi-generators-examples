import { os } from '@orpc/server'
import * as v from 'valibot'
import { CrawlerNameListSchema, GetCrawlerMetricsResponseSchema } from '../components'

export const postXAmzTargetAWSGlueGetCrawlerMetrics = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.GetCrawlerMetrics',
    description: 'Retrieves metrics about specified crawlers.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      CrawlerNameList: v.optional(
        v.intersect([
          CrawlerNameListSchema,
          v.pipe(
            v.any(),
            v.description('A list of the names of crawlers about which to retrieve metrics.'),
          ),
        ]),
      ),
    }),
  )
  .output(GetCrawlerMetricsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
