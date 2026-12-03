import { os } from '@orpc/server'
import { AlertStatusChangedEventSchema } from '../components'

export const postAlertStatusChanged = os
  .route({
    method: 'POST',
    path: '/alert_status_changed',
    summary: 'Triggered when the status for an alert changes',
    description:
      "Triggered when an alert's runtime status for a subscription changes between `IN_ALARM` and `WITHIN_LIMIT`.\nThis indicates a change in the subscription's usage relative to the alert threshold and applies only to usage-based billing.\n",
    successDescription: 'Webhook received successfully',
  })
  .input(AlertStatusChangedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
