import { os } from '@orpc/server'
import * as v from 'valibot'
import { DescribeMetricSetResponseSchema } from '../components'

export const postDescribeMetricSet = os
  .route({
    method: 'POST',
    path: '/DescribeMetricSet',
    description:
      '<p>Describes a dataset.</p> <p>Amazon Lookout for Metrics API actions are eventually consistent. If you do a read operation on a resource immediately after creating or modifying it, use retries to allow time for the write operation to complete.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MetricSetArn: v.pipe(
        v.pipe(v.string(), v.regex(/arn:([a-z\d-]+):.*:.*:.*:.+/), v.maxCodePoints(256)),
        v.description('The ARN of the dataset.'),
      ),
    }),
  )
  .output(DescribeMetricSetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
