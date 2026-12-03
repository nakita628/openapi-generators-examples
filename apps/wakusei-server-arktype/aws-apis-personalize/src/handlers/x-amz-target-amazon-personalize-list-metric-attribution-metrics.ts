import { os } from '@orpc/server'
import { type } from 'arktype'
import { ArnSchema, ListMetricAttributionMetricsResponseSchema } from '../components'

export const postXAmzTargetAmazonPersonalizeListMetricAttributionMetrics = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonPersonalize.ListMetricAttributionMetrics',
    description: 'Lists the metrics for the metric attribution.',
    successDescription: 'Success',
  })
  .input(
    type({
      'maxResults?': type('string'),
      'nextToken?': type('string'),
      'metricAttributionArn?': type(ArnSchema).and(
        type('unknown').describe(
          'The Amazon Resource Name (ARN) of the metric attribution to retrieve attributes for.',
        ),
      ),
    }),
  )
  .output(ListMetricAttributionMetricsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
