import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      AlertArn: type('string')
        .and(/arn:([a-z\d-]+):.*:.*:.*:.+/)
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('The ARN of the alert to describe.'),
    }),
  )
  .output(DescribeAlertResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
