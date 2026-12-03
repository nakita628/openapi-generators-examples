import { os } from '@orpc/server'
import * as z from 'zod'
import { ArnSchema, ListMetricAttributionsResponseSchema } from '../components'

export const postXAmzTargetAmazonPersonalizeListMetricAttributions = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonPersonalize.ListMetricAttributions',
    description: 'Lists metric attributions.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      maxResults: z.string().exactOptional(),
      nextToken: z.string().exactOptional(),
      datasetGroupArn: z
        .intersection(
          ArnSchema,
          z
            .any()
            .meta({
              description: "The metric attributions' dataset group Amazon Resource Name (ARN).",
            }),
        )
        .exactOptional(),
    }),
  )
  .output(ListMetricAttributionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
