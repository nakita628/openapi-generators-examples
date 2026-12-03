import { os } from '@orpc/server'
import { WebhookPayloadSchema } from '../components'

export const postWhatsappWebhooks = os
  .route({
    method: 'POST',
    path: '/whatsapp/webhooks',
    summary: 'Receive incoming WhatsApp messages',
    description:
      'Endpoint for receiving webhook payloads for diverse incoming WhatsApp message types.',
    successDescription: 'Webhook received successfully',
  })
  .input(WebhookPayloadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
