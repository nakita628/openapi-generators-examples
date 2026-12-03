import { os } from '@orpc/server'
import * as z from 'zod'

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
    z.object({
      id: z.uuid().meta({ description: 'Unique identifier for the webhook subscription.' }),
    }),
  )
  .output(
    z.object({
      success: z
        .boolean()
        .meta({ examples: [true] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
