import { os } from '@orpc/server'
import { OnchainActivityDetectedEventSchema } from '../components'

export const postOnchainActivityDetected = os
  .route({
    method: 'POST',
    path: '/onchainActivityDetected',
    tags: ['Onchain Data'],
    summary: 'Onchain activity detected',
    description:
      'Triggered when onchain activity matching your subscription filters is detected. Your API will receive a POST request at the webhook URL you configured. Use `labels` on your webhook subscription to filter which onchain events are delivered (see the Create Webhook Subscription endpoint for allowed labels).',
    successDescription:
      'Webhook received and processed successfully. Return a 200 status code to acknowledge receipt. If your endpoint does not return a 2xx status code, the webhook will be retried with exponential backoff.',
  })
  .input(OnchainActivityDetectedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
