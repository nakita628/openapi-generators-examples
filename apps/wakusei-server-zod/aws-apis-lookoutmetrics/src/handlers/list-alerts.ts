import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      AnomalyDetectorArn: z
        .string()
        .regex(/arn:([a-z\d-]+):.*:.*:.*:.+/)
        .max(256)
        .meta({ description: "The ARN of the alert's detector." })
        .exactOptional(),
    }),
  )
  .output(ListAlertsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
