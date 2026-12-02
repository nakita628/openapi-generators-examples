import { os } from '@orpc/server'
import { WebhookHealthAlertResolvedSchema } from '../components'

export const postHealthAlertResolved = os
  .route({
    method: 'POST',
    path: '/health_alert_resolved',
    description:
      'Sent when a health alert is resolved. Retrieve the notification using `data.id` and an organization Admin API key.\n',
    successDescription:
      'Return a 200 status code to acknowledge receipt of the event. Non-200\nstatus codes will be retried.\n',
  })
  .input(WebhookHealthAlertResolvedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
