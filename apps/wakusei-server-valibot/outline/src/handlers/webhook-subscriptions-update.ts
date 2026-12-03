import { os } from '@orpc/server'
import * as v from 'valibot'
import { WebhookSubscriptionSchema } from '../components'

export const postWebhookSubscriptionsUpdate = os
  .route({
    method: 'POST',
    path: '/webhookSubscriptions.update',
    tags: ['WebhookSubscriptions'],
    summary: 'Update a webhook subscription',
    description:
      'Update an existing webhook subscription. Updating a disabled subscription enables it again. Only workspace administrators can access this endpoint.',
  })
  .input(
    v.object({
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Unique identifier for the webhook subscription.'),
      ),
      name: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(255)),
        v.description('A descriptive name for the webhook subscription.'),
        v.metadata({ examples: ['Production webhook'] }),
      ),
      url: v.pipe(
        v.pipe(v.string(), v.url(), v.maxCodePoints(1024)),
        v.description(
          'The URL that receives webhook requests. Cloud-hosted workspaces require an HTTPS URL.',
        ),
        v.metadata({ examples: ['https://example.com/webhooks/outline'] }),
      ),
      secret: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('An optional secret used to sign webhook requests.'),
          v.metadata({ examples: ['ol_whs_1234567890abcdef'] }),
        ),
      ),
      events: v.pipe(
        v.array(v.string()),
        v.description(
          'Event names or namespaces that trigger the webhook. Use `*` to subscribe to all events.',
        ),
        v.metadata({ examples: [['documents.create', 'documents.update']] }),
      ),
    }),
  )
  .output(v.partial(v.object({ data: WebhookSubscriptionSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
