import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      MetricSetArn: type('string')
        .and(/arn:([a-z\d-]+):.*:.*:.*:.+/)
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('The ARN of the dataset.'),
    }),
  )
  .output(DescribeMetricSetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
