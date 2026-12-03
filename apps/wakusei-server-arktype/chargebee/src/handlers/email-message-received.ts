import { os } from '@orpc/server'
import { EmailMessageReceivedEventSchema } from '../components'

export const postEmailMessageReceived = os
  .route({
    method: 'POST',
    path: '/email_message_received',
    summary: 'Triggered when an inbound email message is received in Billing Desk.',
    description:
      'Triggered when an inbound email message is received in Billing Desk.\nThe event content includes `email_message`.\n',
    successDescription: 'Webhook received successfully',
  })
  .input(EmailMessageReceivedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
