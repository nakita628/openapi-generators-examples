import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      AnomalyDetectorArn: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/arn:([a-z\d-]+):.*:.*:.*:.+/), v.maxCodePoints(256)),
          v.description('The ARN of the anomaly detector containing the metrics sets to list.'),
        ),
      ),
    }),
  )
  .output(ListMetricSetsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
