import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      AnomalyDetectorArn: z
        .string()
        .regex(/arn:([a-z\d-]+):.*:.*:.*:.+/)
        .max(256)
        .meta({ description: 'The ARN of the detector to describe.' }),
    }),
  )
  .output(DescribeAnomalyDetectorResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
