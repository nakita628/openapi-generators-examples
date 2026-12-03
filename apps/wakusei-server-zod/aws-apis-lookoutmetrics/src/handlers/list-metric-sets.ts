import { os } from '@orpc/server'
import * as z from 'zod'
import { ListMetricSetsResponseSchema } from '../components'

export const postListMetricSets = os
  .route({
    method: 'POST',
    path: '/ListMetricSets',
    description:
      '<p>Lists the datasets in the current AWS Region.</p> <p>Amazon Lookout for Metrics API actions are eventually consistent. If you do a read operation on a resource immediately after creating or modifying it, use retries to allow time for the write operation to complete.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      AnomalyDetectorArn: z
        .string()
        .regex(/arn:([a-z\d-]+):.*:.*:.*:.+/)
        .max(256)
        .meta({
          description: 'The ARN of the anomaly detector containing the metrics sets to list.',
        })
        .exactOptional(),
    }),
  )
  .output(ListMetricSetsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
