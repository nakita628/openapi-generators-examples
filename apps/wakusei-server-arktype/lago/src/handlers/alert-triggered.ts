import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      webhook_type: "'alert.triggered'",
      object_type: "'triggered_alert'",
      organization_id: type('string.uuid').describe(
        'Unique identifier of the organization, created by Lago.',
      ),
      triggered_alert: TriggeredAlertObjectSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
