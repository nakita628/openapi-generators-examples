import { os } from '@orpc/server'
import { type } from 'arktype'
import { DescribeAnomalyDetectorResponseSchema } from '../components'

export const postDescribeAnomalyDetector = os
  .route({
    method: 'POST',
    path: '/DescribeAnomalyDetector',
    description:
      '<p>Describes a detector.</p> <p>Amazon Lookout for Metrics API actions are eventually consistent. If you do a read operation on a resource immediately after creating or modifying it, use retries to allow time for the write operation to complete.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      AnomalyDetectorArn: type('string')
        .and(/arn:([a-z\d-]+):.*:.*:.*:.+/)
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('The ARN of the detector to describe.'),
    }),
  )
  .output(DescribeAnomalyDetectorResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
