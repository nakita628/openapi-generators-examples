import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      MetricSetArn: z
        .string()
        .regex(/arn:([a-z\d-]+):.*:.*:.*:.+/)
        .max(256)
        .meta({ description: 'The ARN of the dataset.' }),
    }),
  )
  .output(DescribeMetricSetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
