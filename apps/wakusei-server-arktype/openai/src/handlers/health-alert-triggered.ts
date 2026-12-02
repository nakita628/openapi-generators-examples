import { os } from '@orpc/server'
import { WebhookHealthAlertTriggeredSchema } from '../components'

export const postHealthAlertTriggered = os
  .route({
    method: 'POST',
    path: '/health_alert_triggered',
    description:
      'Sent when a health alert is triggered. Retrieve the notification using `data.id` and an organization Admin API key.\n',
    successDescription:
      'Return a 200 status code to acknowledge receipt of the event. Non-200\nstatus codes will be retried.\n',
  })
  .input(WebhookHealthAlertTriggeredSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
