import { os } from '@orpc/server'
import { type } from 'arktype'
import { ListAlertsResponseSchema } from '../components'

export const postListAlerts = os
  .route({
    method: 'POST',
    path: '/ListAlerts',
    description:
      '<p>Lists the alerts attached to a detector.</p> <p>Amazon Lookout for Metrics API actions are eventually consistent. If you do a read operation on a resource immediately after creating or modifying it, use retries to allow time for the write operation to complete.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      'AnomalyDetectorArn?': type('string')
        .and(/arn:([a-z\d-]+):.*:.*:.*:.+/)
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe("The ARN of the alert's detector."),
    }),
  )
  .output(ListAlertsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
