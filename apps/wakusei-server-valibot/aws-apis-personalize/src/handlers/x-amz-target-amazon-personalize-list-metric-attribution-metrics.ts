import { os } from '@orpc/server'
import * as v from 'valibot'
import { ArnSchema, ListMetricAttributionMetricsResponseSchema } from '../components'

export const postXAmzTargetAmazonPersonalizeListMetricAttributionMetrics = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonPersonalize.ListMetricAttributionMetrics',
    description: 'Lists the metrics for the metric attribution.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      maxResults: v.optional(v.string()),
      nextToken: v.optional(v.string()),
      metricAttributionArn: v.optional(
        v.intersect([
          ArnSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon Resource Name (ARN) of the metric attribution to retrieve attributes for.',
            ),
          ),
        ]),
      ),
    }),
  )
  .output(ListMetricAttributionMetricsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
