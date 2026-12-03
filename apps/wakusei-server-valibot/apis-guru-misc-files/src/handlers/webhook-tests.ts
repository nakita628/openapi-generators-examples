import { os } from '@orpc/server'
import { WebhookTestEntitySchema } from '../components'

export const postWebhookTests = os
  .route({
    method: 'POST',
    path: '/webhook_tests',
    tags: ['webhook_tests'],
    summary: 'Create Webhook Test',
    description: 'Create Webhook Test',
    successStatus: 201,
    successDescription: 'The WebhookTests object.',
  })
  .output(WebhookTestEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
