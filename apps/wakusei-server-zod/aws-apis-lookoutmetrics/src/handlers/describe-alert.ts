import { os } from '@orpc/server'
import * as z from 'zod'
import { DescribeAlertResponseSchema } from '../components'

export const postDescribeAlert = os
  .route({
    method: 'POST',
    path: '/DescribeAlert',
    description:
      '<p>Describes an alert.</p> <p>Amazon Lookout for Metrics API actions are eventually consistent. If you do a read operation on a resource immediately after creating or modifying it, use retries to allow time for the write operation to complete.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      AlertArn: z
        .string()
        .regex(/arn:([a-z\d-]+):.*:.*:.*:.+/)
        .max(256)
        .meta({ description: 'The ARN of the alert to describe.' }),
    }),
  )
  .output(DescribeAlertResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
