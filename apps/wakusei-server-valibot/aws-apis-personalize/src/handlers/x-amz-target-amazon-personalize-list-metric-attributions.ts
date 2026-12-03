import { os } from '@orpc/server'
import * as v from 'valibot'
import { ArnSchema, ListMetricAttributionsResponseSchema } from '../components'

export const postXAmzTargetAmazonPersonalizeListMetricAttributions = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonPersonalize.ListMetricAttributions',
    description: 'Lists metric attributions.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      maxResults: v.optional(v.string()),
      nextToken: v.optional(v.string()),
      datasetGroupArn: v.optional(
        v.intersect([
          ArnSchema,
          v.pipe(
            v.any(),
            v.description("The metric attributions' dataset group Amazon Resource Name (ARN)."),
          ),
        ]),
      ),
    }),
  )
  .output(ListMetricAttributionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
