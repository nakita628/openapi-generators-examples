import { os } from '@orpc/server'
import { type } from 'arktype'
import { ArnSchema, ListMetricAttributionsResponseSchema } from '../components'

export const postXAmzTargetAmazonPersonalizeListMetricAttributions = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonPersonalize.ListMetricAttributions',
    description: 'Lists metric attributions.',
    successDescription: 'Success',
  })
  .input(
    type({
      'maxResults?': type('string'),
      'nextToken?': type('string'),
      'datasetGroupArn?': type(ArnSchema).and(
        type('unknown').describe(
          "The metric attributions' dataset group Amazon Resource Name (ARN).",
        ),
      ),
    }),
  )
  .output(ListMetricAttributionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
