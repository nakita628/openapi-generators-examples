import { os } from '@orpc/server'
import * as z from 'zod'
import { ArnSchema, ListMetricAttributionMetricsResponseSchema } from '../components'

export const postXAmzTargetAmazonPersonalizeListMetricAttributionMetrics = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonPersonalize.ListMetricAttributionMetrics',
    description: 'Lists the metrics for the metric attribution.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      maxResults: z.string().exactOptional(),
      nextToken: z.string().exactOptional(),
      metricAttributionArn: z
        .intersection(
          ArnSchema,
          z
            .any()
            .meta({
              description:
                'The Amazon Resource Name (ARN) of the metric attribution to retrieve attributes for.',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(ListMetricAttributionMetricsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
