import { os } from '@orpc/server'
import * as z from 'zod'
import { TriggeredAlertObjectSchema } from '../components'

export const postAlertTriggered = os
  .route({
    method: 'POST',
    path: '/alert_triggered',
    summary: 'A new alert was triggered',
    description: 'One or more thresholds defined in the alert were crossed',
    successDescription: 'Return a 200 status to indicate that the data was received successfully',
  })
  .input(
    z.object({
      webhook_type: z.literal('alert.triggered'),
      object_type: z.literal('triggered_alert'),
      organization_id: z
        .uuid()
        .meta({
          description: 'Unique identifier of the organization, created by Lago.',
          examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
        }),
      triggered_alert: TriggeredAlertObjectSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
