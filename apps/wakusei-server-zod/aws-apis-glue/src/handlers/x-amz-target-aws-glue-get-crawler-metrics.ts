import { os } from '@orpc/server'
import * as z from 'zod'
import { CrawlerNameListSchema, GetCrawlerMetricsResponseSchema } from '../components'

export const postXAmzTargetAWSGlueGetCrawlerMetrics = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.GetCrawlerMetrics',
    description: 'Retrieves metrics about specified crawlers.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      CrawlerNameList: z
        .intersection(
          CrawlerNameListSchema,
          z
            .any()
            .meta({
              description: 'A list of the names of crawlers about which to retrieve metrics.',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(GetCrawlerMetricsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
