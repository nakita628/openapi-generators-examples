import { os } from '@orpc/server'
import { type } from 'arktype'

export const postWebhookSubscriptionsDelete = os
  .route({
    method: 'POST',
    path: '/webhookSubscriptions.delete',
    tags: ['WebhookSubscriptions'],
    summary: 'Delete a webhook subscription',
    description:
      'Delete a webhook subscription. Only workspace administrators can access this endpoint.',
  })
  .input(
    type({ id: type('string.uuid').describe('Unique identifier for the webhook subscription.') }),
  )
  .output(type({ 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
